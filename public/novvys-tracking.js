/*
 * Novvys: configuração do tracking + Consent Mode. Carregado UMA vez no <head>,
 * de forma síncrona, antes de /whatsapp.js. Arquivo externo (e não inline) porque
 * a CSP do site é `script-src 'self'` sem 'unsafe-inline'.
 * Não duplicar com GTM/GA4.
 */
(function () {
  // Trusted Types: a CSP exige `require-trusted-types-for 'script'`. Registramos a
  // política "default" aqui (antes do bundle do site) para que o <script src> do
  // Google tag possa ser criado. O bundle (src/scripts/trusted-types.ts) ignora o
  // erro se a política já existir.
  if (window.trustedTypes && window.trustedTypes.createPolicy) {
    try {
      window.trustedTypes.createPolicy("default", {
        createHTML: function (input) { return input; },
        createScript: function (input) { return input; },
        createScriptURL: function (input) { return input; },
      });
    } catch (e) {}
  }

  var data = (document.currentScript && document.currentScript.dataset) || {};
  window.NOVVYS_TRACKING = {
    number: data.number || "5531987010072",
    message:
      data.message ||
      "Oi João, vim pelo site da Novvys e gostaria de conversar sobre um projeto.",
    sendTo: "AW-18597897038/2P37CJjal8AdEM7GlaRF",
  };
})();

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
const denied = { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
window.novvysConsent = { ...denied };
gtag("consent", "default", denied);
let novvysTagLoaded = false;

// O banner/CMP chama esta função com a escolha REAL, inclusive no retorno à página.
function setNovvysConsent(choice) {
  choice = choice || {};
  window.novvysConsent = Object.fromEntries(Object.keys(denied).map(k => [k, choice[k] === "granted" ? "granted" : "denied"]));
  gtag("consent", "update", window.novvysConsent);
  if (window.novvysConsent.ad_storage === "granted" && !novvysTagLoaded) {
    novvysTagLoaded = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=AW-18597897038";
    document.head.appendChild(script);
    gtag("js", new Date()); gtag("config", "AW-18597897038");
  }
  document.dispatchEvent(new Event("novvys:consent"));
}

/*
 * CMP mínimo: persistência e reaplicação da escolha. Fica aqui (síncrono, no head)
 * para que a escolha salva já esteja aplicada antes de /whatsapp.js rodar — se o
 * consentimento fosse reaplicado depois, o capture() inicial apagaria a atribuição
 * guardada. A UI do banner está em src/components/ConsentBanner.astro.
 */
const NOVVYS_CONSENT_KEY = "novvys_consent_v1";
function readNovvysConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(NOVVYS_CONSENT_KEY));
    if (saved && saved.v === 1 && saved.choice && typeof saved.choice === "object") return saved;
  } catch (e) {}
  return null;
}
function saveNovvysConsent(choice) {
  const record = { v: 1, at: new Date().toISOString(), choice: choice || {} };
  try { localStorage.setItem(NOVVYS_CONSENT_KEY, JSON.stringify(record)); } catch (e) {}
  setNovvysConsent(record.choice);
  if (record.choice.ad_storage !== "granted") {
    // Revogação: remove cookies de anúncios first-party já gravados pela tag.
    document.cookie.split(";").forEach(c => {
      const name = c.split("=")[0].trim();
      if (/^(_gcl_|_gac_)/.test(name)) {
        const host = location.hostname.replace(/^www\./, "");
        [location.hostname, "." + host].forEach(domain => {
          document.cookie = name + "=; Max-Age=0; path=/; domain=" + domain;
        });
        document.cookie = name + "=; Max-Age=0; path=/";
      }
    });
  }
  return record;
}
(function () {
  const saved = readNovvysConsent();
  if (saved) setNovvysConsent(saved.choice);
})();
