# WhatsApp + Google Ads tracking

Conversão principal: **clique no WhatsApp do João** (`AW-18597897038/2P37CJjal8AdEM7GlaRF`, ação `7919234328` — `whatsapp_click`, conta `9070692433`). Etapas offline (conversation, qualified, meeting, client) são enviadas pelo Vittor via Data Manager API — nada é enviado pelo site.

## Peças

| Arquivo | Papel |
|---|---|
| `public/novvys-tracking.js` | Config (`NOVVYS_TRACKING`), Consent Mode com tudo `denied`, `setNovvysConsent`, persistência/reaplicação da escolha. Síncrono no `<head>`, uma vez (`Layout.astro`). Externo porque a CSP não permite script inline. |
| `public/whatsapp.js` | Delegação de clique em `a[data-whatsapp]`, Lead ID `NV-…`, conversão com `transaction_id`, `POST /api/lead`, abre o WhatsApp após callback/timeout (~1,2 s). Guarda de carregamento único. |
| `src/components/ConsentBanner.astro` | UI do banner. “Aceitar mensuração” = `ad_storage` + `ad_user_data`; personalização/analytics ficam `denied`. “Recusar” = `{}`. Revogação: “Preferências de cookies” no rodapé (`data-consent-open`). |
| `server/lead/index.mjs` | Lambda do `POST /api/lead` (Function URL atrás do CloudFront `/api/*`). `SET NX EX` em `lead:novvys:<Lead ID>`. |
| `cloudformation.yaml` / `deploy.sh` | Lambda, Function URL, behavior `/api/*`, CSP com domínios do Google tag. `deploy.sh` publica o código da Lambda. |

O Google tag (`gtag/js?id=AW-18597897038`) só é injetado depois de `ad_storage: granted`. Não há GTM nem GA4.

## Segredos (somente servidor)

No `.env` (fora do Git) antes do `./deploy.sh`:

```
NOVVYS_KV_REST_API_URL=...
NOVVYS_KV_REST_API_TOKEN=...
```

Sem eles o endpoint responde `503 {saved:false}` e o WhatsApp continua abrindo. `OriginVerifySecret` é gerado no primeiro deploy e guardado só na stack.

Obs.: o CloudFront troca respostas 403/404 da API pela página 404 (CustomErrorResponses da distribuição). Para o teste, o que vale é `200 {"saved":true}`.

## Aceite antes de liberar a campanha

- [ ] `/desenvolvimento-de-software/` e âncoras `#servicos`, `#cases`, `#processo`, `#contato` em produção (mobile, desktop, teclado).
- [ ] Sem consentimento: botão abre; nada em `localStorage['novvys_ads_v1']`; nenhum request para `googletagmanager.com`/`googleadservices.com`.
- [ ] Com consentimento: um único `gtag/js?id=AW-18597897038`; clique abre o WhatsApp com `[NV-XXXXXXXXXXXX]` em até ~1,2 s; `POST /api/lead` → `200 {"saved":true}`; chave `lead:novvys:<Lead ID>` existe no KV.
- [ ] Network/Tag Assistant: conversão com label `2P37CJjal8AdEM7GlaRF` exatamente uma vez no fluxo normal; clique duplo não duplica (mesmo `transaction_id`).
- [ ] Console sem violações de CSP/Trusted Types ao carregar a tag.
- [ ] Revogar em “Preferências de cookies”: consent `denied`, `novvys_ads_v1` e cookies `_gcl_*` removidos.
- [ ] Backend indisponível e ad blocker: WhatsApp continua abrindo.
- [ ] Nenhum e-mail, telefone, mensagem ou click ID em parâmetros de analytics, URL pública ou logs.
- [ ] Avisar o Vittor para a verificação final. Campanha continua pausada até lá.
