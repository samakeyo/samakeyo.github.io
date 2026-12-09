(() => {
  // Set to your verified GoatCounter HTTPS site origin; leave empty until configured.
  const GOATCOUNTER_SITE = "https://samakeyo.goatcounter.com";
  if (!/^https:\/\/[a-z0-9-]+\.goatcounter\.com$/i.test(GOATCOUNTER_SITE)) return;
  const script = document.createElement("script");
  script.async = true;
  script.dataset.goatcounter = GOATCOUNTER_SITE + "/count";
  script.src = "https://gc.zgo.at/count.js";
  document.head.appendChild(script);

  const el = document.getElementById("visitor-count");
  if (!el) return;
  // Public aggregate visit count; intentionally hide on network or permission failures.
  fetch(GOATCOUNTER_SITE + "/counter/TOTAL.json", {credentials: "omit"})
    .then(response => {
      if (!response.ok) throw new Error("Counter unavailable");
      return response.json();
    })
    .then(data => {
      const raw = String(data.count ?? "").replace(/[,\s\u00a0\u202f]/g, "");
      if (!/^\d+$/.test(raw)) return;
      el.textContent = "You are visitor number " + raw.padStart(6, "0") + ". ";
      el.hidden = false;
    })
    .catch(() => {});
})();
