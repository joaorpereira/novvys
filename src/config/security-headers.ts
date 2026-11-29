const CSP_DIRECTIVES = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Google tag (Google Ads, conversão do clique no WhatsApp). Só carrega após consentimento.
  "script-src 'self' https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com https://www.google.com.br https://td.doubleclick.net",
  "connect-src 'self' https://www.googletagmanager.com https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://www.google.com https://www.google.com.br https://pagead2.googlesyndication.com",
  "frame-src https://td.doubleclick.net https://bid.g.doubleclick.net https://www.googletagmanager.com",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
  "require-trusted-types-for 'script'",
  "trusted-types default",
] as const;

/** Directives that only apply as HTTP headers, not in `<meta http-equiv>`. */
const HEADER_ONLY_DIRECTIVES = new Set(["frame-ancestors"]);

function joinDirectives(directives: readonly string[]): string {
  return directives.join("; ");
}

/** Full CSP for HTTP response headers (`_headers`, dev/preview server). */
export const CONTENT_SECURITY_POLICY = joinDirectives(CSP_DIRECTIVES);

/** CSP for `<meta http-equiv>` — excludes header-only directives. */
export const META_CONTENT_SECURITY_POLICY = joinDirectives(
  CSP_DIRECTIVES.filter((directive) => {
    const name = directive.split(/\s+/)[0];
    return !HEADER_ONLY_DIRECTIVES.has(name);
  }),
);

export const SECURITY_HEADERS: Record<string, string> = {
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()",
};

/** Netlify / Cloudflare Pages `_headers` file body. */
export function buildHeadersFile(): string {
  const lines = ["/*"];
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    lines.push(`  ${name}: ${value}`);
  }
  return `${lines.join("\n")}\n`;
}
