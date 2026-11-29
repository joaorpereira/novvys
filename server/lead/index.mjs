/*
 * POST /api/lead — AWS Lambda (Function URL) atrás do CloudFront, behavior /api/*.
 * Lógica do endpoint privado da Novvys; só a assinatura foi adaptada do exemplo
 * Node/Vercel (req/res) para o evento da Lambda Function URL (payload 2.0).
 *
 * Segredos (somente servidor, nunca no Git nem no JS do navegador):
 *   NOVVYS_KV_REST_API_URL, NOVVYS_KV_REST_API_TOKEN  — KV/Redis REST privado
 *   NOVVYS_ORIGIN_VERIFY                               — header que só o CloudFront envia
 * Nenhum dado de nome/telefone/mensagem do visitante vai ao KV.
 */
import { createHash, timingSafeEqual } from "node:crypto";

const TTL = 90 * 86400, ids = ["gclid", "gbraid", "wbraid"];
const fields = [...ids, "utm_source", "utm_medium", "utm_campaign"];
const ORIGINS = ["https://www.novvys.com", "https://novvys.com"];

async function kv(command) {
  const r = await fetch(process.env.NOVVYS_KV_REST_API_URL, {
    method: "POST", headers: { Authorization: `Bearer ${process.env.NOVVYS_KV_REST_API_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command), signal: AbortSignal.timeout(2500)
  });
  if (!r.ok) throw new Error("storage");
  const data = await r.json();
  if (data.error) throw new Error("storage");
  return data.result;
}

function cleanHit(hit) {
  if (hit == null) return null;
  const time = Date.parse(hit.at), age = Date.now() - time;
  if (!Number.isFinite(time) || age < -60000 || age > TTL * 1000) throw new Error("input");
  const out = { at: new Date(time).toISOString() };
  for (const f of fields) {
    const value = hit[f] || "";
    if (typeof value !== "string" || value.length > 512 || (ids.includes(f) && !/^[A-Za-z0-9._~-]*$/.test(value))) throw new Error("input");
    out[f] = value;
  }
  return out;
}

function sameSecret(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || !b) return false;
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** IP do visitante pelo mecanismo confiável do CloudFront (CloudFront-Viewer-Address = "ip:porta"). */
function viewerIp(headers) {
  const addr = headers["cloudfront-viewer-address"];
  if (!addr) return "unknown";
  const i = addr.lastIndexOf(":");
  return i > 0 ? addr.slice(0, i) : addr;
}

const reply = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  body: JSON.stringify(body),
});

export async function handler(event) {
  const headers = Object.fromEntries(Object.entries(event.headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
  // Só aceita chamadas que passaram pelo CloudFront (a Function URL é pública por natureza).
  if (!sameSecret(headers["x-novvys-origin-verify"], process.env.NOVVYS_ORIGIN_VERIFY)) return reply(403, { saved: false });
  if (event.requestContext?.http?.method !== "POST") return reply(405, { saved: false });
  if (!ORIGINS.includes(headers.origin)) return reply(403, { saved: false });
  if (!headers["content-type"]?.startsWith("application/json")) return reply(415, { saved: false });
  let body, last;
  try {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || "", "base64").toString("utf8") : event.body || "";
    if (raw.length > 4096) throw new Error("input");
    body = JSON.parse(raw);
    if (JSON.stringify(body).length > 4096 || !/^NV-[A-F0-9]{12}$/.test(body.lead_id) || body.consent?.ad_storage !== "granted") throw new Error("input");
    last = cleanHit(body.last);
  } catch { return reply(400, { saved: false }); }
  if (!process.env.NOVVYS_KV_REST_API_URL || !process.env.NOVVYS_KV_REST_API_TOKEN) return reply(503, { saved: false });
  try {
    // O valor cru do IP não é salvo no KV; só um hash efêmero (60 s) para rate limit.
    const ip = viewerIp(headers);
    const rate = "rate:novvys:" + createHash("sha256").update(ip + Math.floor(Date.now() / 60000)).digest("hex");
    const count = Number(await kv(["INCR", rate]));
    if (count === 1) await kv(["EXPIRE", rate, 60]);
    if (count > 30) return reply(429, { saved: false });
    const consent = Object.fromEntries(["ad_storage", "ad_user_data", "ad_personalization"].map(f => [f, body.consent[f] === "granted" ? "granted" : "denied"]));
    const record = { lead_id: body.lead_id, clicked_at: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"), last, consent };
    const keepFor = last ? Math.max(1, Math.min(TTL, Math.floor((Date.parse(last.at) + TTL * 1000 - Date.now()) / 1000))) : TTL;
    await kv(["SET", "lead:novvys:" + body.lead_id, JSON.stringify(record), "NX", "EX", keepFor]);
    return reply(200, { saved: true });
  } catch { return reply(503, { saved: false }); }
}
