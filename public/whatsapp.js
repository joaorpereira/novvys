/* Novvys: atribuição privada + conversão do clique; sem dependências. */
(() => {
  // Carregamento único: evita handlers duplicados se o script for incluído de novo.
  if (window.__novvysWhatsappInit) return;
  window.__novvysWhatsappInit = true;
  const cfg = window.NOVVYS_TRACKING, key = "novvys_ads_v1", ttl = 90 * 864e5;
  if (!cfg?.number || !/^AW-\d+\/[A-Za-z0-9_-]+$/.test(cfg.sendTo)) return;
  const ids = ["gclid", "gbraid", "wbraid"];
  const fields = [...ids, "utm_source", "utm_medium", "utm_campaign"];
  const allowed = () => window.novvysConsent?.ad_storage === "granted";
  let record = null, leadId = null, busy = false;
  function capture() {
    if (!allowed()) {
      record = null;
      try { localStorage.removeItem(key); } catch {}
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      const age = Date.now() - Date.parse(saved?.last?.at);
      if (age >= 0 && age < ttl) record = saved;
    } catch {}
    const q = new URLSearchParams(location.search);
    const hit = Object.fromEntries(fields.map(f => [f, (q.get(f) || "").trim().slice(0, 512)]));
    if (ids.some(f => hit[f]) && ids.some(f => hit[f] !== (record?.last?.[f] || ""))) {
      hit.at = new Date().toISOString();
      record = { last: hit };
      try { localStorage.setItem(key, JSON.stringify(record)); } catch {}
    }
  }
  capture();
  document.addEventListener("novvys:consent", capture);
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[data-whatsapp]");
    if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (busy) return;
    busy = true;
    capture();
    leadId ||= "NV-" + crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
    const url = `https://wa.me/${cfg.number}?text=${encodeURIComponent(`${cfg.message} [${leadId}]`)}`;
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    const save = allowed() ? fetch("/api/lead", {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ lead_id: leadId, last: record?.last || null, consent: window.novvysConsent })
    }).then(r => r.ok ? r.json() : null).catch(() => null) : Promise.resolve();
    const conversion = new Promise(resolve => {
      if (allowed() && typeof gtag === "function") gtag("event", "conversion", {
        send_to: cfg.sendTo, transaction_id: leadId, value: 0, currency: "BRL",
        event_callback: resolve, event_timeout: 900
      });
      else resolve();
      setTimeout(resolve, 1100);
    });
    Promise.race([Promise.allSettled([save, conversion]), pause(1200)]).then(() => {
      location.assign(url);
      busy = false;
    });
  });
})();
