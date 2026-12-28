  // ---- language (EN / TR) ----
  const I18N = window.E3HO7_I18N || { en: {}, tr: {} };
  const root = document.documentElement;
  // ---- visitor counter (Abacus, keyless, no IP stored) ----
  const visitEl = document.getElementById('visitCount');
  let lastVisitCount = null;
  function renderVisits() {
    if (!visitEl || lastVisitCount == null) return;
    const label = (typeof currentLang !== 'undefined' && currentLang === 'tr') ? 'Ziyaret' : 'Visits';
    const num = Number(lastVisitCount).toLocaleString((typeof currentLang !== 'undefined' && currentLang === 'tr') ? 'tr-TR' : 'en-US');
    visitEl.textContent = label + ': ' + num;
  }
  (async () => {
    if (!visitEl) return;
    try {
      const sessKey = 'e3ho7.visited';
      const already = sessionStorage.getItem(sessKey) === '1';
      const url = already
        ? 'https://abacus.jasoncameron.dev/get/e3ho7.github.io/visits'
        : 'https://abacus.jasoncameron.dev/hit/e3ho7.github.io/visits';
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.value !== 'number') return;
      lastVisitCount = data.value;
      if (!already) sessionStorage.setItem(sessKey, '1');
      renderVisits();
    } catch (e) { /* keep silent */ }
  })();
