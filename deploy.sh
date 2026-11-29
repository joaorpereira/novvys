#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

if [[ -f .env ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

: "${AWS_PROFILE:?Set AWS_PROFILE in .env or your shell environment}"

REGION="${AWS_REGION:-${AWS_DEFAULT_REGION:-$(aws configure get region --profile "$AWS_PROFILE" 2>/dev/null || true)}}"
if [[ -z "$REGION" ]]; then
  echo "Error: AWS region not set. Add AWS_REGION to .env or pass it as the second argument."
  exit 1
fi

STACK_NAME="${STACK_NAME:-novvys-website}"
BUCKET_NAME="${1:-${BUCKET_NAME:-}}"
REGION="${2:-$REGION}"

if [[ -z "$BUCKET_NAME" ]]; then
  ACCOUNT_ID="$(aws sts get-caller-identity --profile "$AWS_PROFILE" --query Account --output text)"
  BUCKET_NAME="novvys-site-${ACCOUNT_ID}"
fi

echo "==> Deploying CloudFormation stack: ${STACK_NAME} (${REGION})"
echo "    S3 bucket: ${BUCKET_NAME}"

CF_PARAMS="BucketName=${BUCKET_NAME}"
if [[ -n "${APEX_DOMAIN:-}" || -n "${WWW_DOMAIN:-}" || -n "${ACM_CERTIFICATE_ARN:-}" ]]; then
  if [[ -z "${APEX_DOMAIN:-}" || -z "${WWW_DOMAIN:-}" || -z "${ACM_CERTIFICATE_ARN:-}" ]]; then
    echo "Error: Custom domain requires all three in .env: APEX_DOMAIN, WWW_DOMAIN, ACM_CERTIFICATE_ARN"
    exit 1
  fi
  CF_PARAMS="${CF_PARAMS} ApexDomainName=${APEX_DOMAIN} WwwDomainName=${WWW_DOMAIN} AcmCertificateArn=${ACM_CERTIFICATE_ARN}"
  echo "    Custom domain: ${APEX_DOMAIN} -> ${WWW_DOMAIN}"
else
  echo "    WARNING: Deploying without custom domains on CloudFront."
  echo "             If DNS points novvys.com to this distribution, the site will return 403."
  echo "             Add APEX_DOMAIN, WWW_DOMAIN, ACM_CERTIFICATE_ARN to .env and redeploy."
fi

# POST /api/lead: segredos só de servidor, lidos do .env (fora do Git).
# Se não vierem no .env, o CloudFormation mantém os valores já gravados na stack.
if [[ -n "${NOVVYS_KV_REST_API_URL:-}" ]]; then
  CF_PARAMS="${CF_PARAMS} KvRestApiUrl=${NOVVYS_KV_REST_API_URL}"
fi
if [[ -n "${NOVVYS_KV_REST_API_TOKEN:-}" ]]; then
  CF_PARAMS="${CF_PARAMS} KvRestApiToken=${NOVVYS_KV_REST_API_TOKEN}"
fi
if [[ -n "${NOVVYS_ORIGIN_VERIFY:-}" ]]; then
  CF_PARAMS="${CF_PARAMS} OriginVerifySecret=${NOVVYS_ORIGIN_VERIFY}"
else
  HAS_ORIGIN_SECRET="$(aws cloudformation describe-stacks \
    --stack-name "$STACK_NAME" --region "$REGION" --profile "$AWS_PROFILE" \
    --query "length(Stacks[0].Parameters[?ParameterKey=='OriginVerifySecret'])" \
    --output text 2>/dev/null || echo 0)"
  if [[ "$HAS_ORIGIN_SECRET" != "1" ]]; then
    echo "    Generating OriginVerifySecret (stored only in the stack; set NOVVYS_ORIGIN_VERIFY in .env to rotate)"
    CF_PARAMS="${CF_PARAMS} OriginVerifySecret=$(openssl rand -hex 32)"
  fi
fi

aws cloudformation deploy \
  --template-file cloudformation.yaml \
  --stack-name "$STACK_NAME" \
  --parameter-overrides ${CF_PARAMS} \
  --capabilities CAPABILITY_IAM \
  --region "$REGION" \
  --profile "$AWS_PROFILE"

CF_URL="$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --profile "$AWS_PROFILE" \
  --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDomain'].OutputValue" \
  --output text)"
DISTRIBUTION_ID="$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --profile "$AWS_PROFILE" \
  --query "Stacks[0].Outputs[?OutputKey=='DistributionId'].OutputValue" \
  --output text)"
LEAD_FUNCTION="$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --profile "$AWS_PROFILE" \
  --query "Stacks[0].Outputs[?OutputKey=='LeadFunctionName'].OutputValue" \
  --output text)"

echo "==> Publishing POST /api/lead code to Lambda ${LEAD_FUNCTION}"
LEAD_ZIP="$(mktemp -d)/lead.zip"
(cd server/lead && zip -q -j "$LEAD_ZIP" index.mjs)
aws lambda update-function-code \
  --function-name "$LEAD_FUNCTION" \
  --zip-file "fileb://${LEAD_ZIP}" \
  --region "$REGION" \
  --profile "$AWS_PROFILE" \
  --query 'LastModified' \
  --output text
aws lambda wait function-updated --function-name "$LEAD_FUNCTION" --region "$REGION" --profile "$AWS_PROFILE"

if [[ -n "${SITE_URL:-}" ]]; then
  :
elif [[ -n "${WWW_DOMAIN:-}" ]]; then
  SITE_URL="https://${WWW_DOMAIN}"
else
  SITE_URL="https://${CF_URL}"
fi
BASE_PATH="${BASE_PATH:-/}"

if [[ -f .nvmrc ]]; then
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  if [[ -s "$NVM_DIR/nvm.sh" ]]; then
    # shellcheck disable=SC1091
    source "$NVM_DIR/nvm.sh"
    nvm install >/dev/null
    nvm use >/dev/null
  fi
fi

NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo 0)"
if [[ "$NODE_MAJOR" -lt 24 ]]; then
  echo "Error: Node.js >= 24 required (current: $(node -v 2>/dev/null || echo unknown))."
  echo "Run: nvm install && nvm use   (or: fnm use / mise install)"
  exit 1
fi

echo "==> Building Astro site"
echo "    SITE_URL=${SITE_URL}"
echo "    BASE_PATH=${BASE_PATH}"

npm ci
SITE_URL="$SITE_URL" BASE_PATH="$BASE_PATH" npm run build

cat > dist/robots.txt <<EOF
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap-index.xml
EOF

echo "==> Uploading dist/ to s3://${BUCKET_NAME}"
aws s3 sync dist/ "s3://${BUCKET_NAME}/" \
  --delete \
  --cache-control "public,max-age=31536000,immutable" \
  --exclude "index.html" \
  --exclude "*/index.html" \
  --exclude "404.html" \
  --exclude "sitemap*.xml" \
  --exclude "robots.txt" \
  --exclude "llms.txt" \
  --exclude "llms-full.txt" \
  --exclude "services.md" \
  --exclude "whatsapp.js" \
  --exclude "novvys-tracking.js" \
  --region "$REGION" \
  --profile "$AWS_PROFILE"

aws s3 sync dist/ "s3://${BUCKET_NAME}/" \
  --cache-control "public,max-age=0,must-revalidate" \
  --exclude "*" \
  --include "index.html" \
  --include "*/index.html" \
  --include "404.html" \
  --include "sitemap*.xml" \
  --include "robots.txt" \
  --include "llms.txt" \
  --include "llms-full.txt" \
  --include "services.md" \
  --include "whatsapp.js" \
  --include "novvys-tracking.js" \
  --region "$REGION" \
  --profile "$AWS_PROFILE"

echo "==> Invalidating CloudFront cache"
aws cloudfront create-invalidation \
  --distribution-id "$DISTRIBUTION_ID" \
  --paths "/*" \
  --profile "$AWS_PROFILE" \
  --output text \
  --query 'Invalidation.Id'

echo ""
echo "Deployment complete!"
echo "  Stack:        ${STACK_NAME}"
echo "  Region:       ${REGION}"
echo "  Bucket:       ${BUCKET_NAME}"
echo "  Website URL:  ${SITE_URL}"
echo ""
echo "Next deploys: ./deploy.sh ${BUCKET_NAME} ${REGION}"
