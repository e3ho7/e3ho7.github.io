  // ---- language (EN / TR) ----
  const I18N = window.E3HO7_I18N || { en: {}, tr: {} };
  const UI_EXTRA = {
    en: { 'nav.top': 'Back to top', 'contact.copy': 'Copy email', 'contact.copied': 'Copied', 'card.metaTL': 'Open source · TypeScript', 'card.metaWV': 'Open source · Go', 'workflow.h': 'Workflow', 'workflow.sub': 'From traffic capture to security audit: how the two tools work together.', 'workflow.s1': 'Capture the traffic', 'workflow.d1': 'WireVeil records HTTP/HTTPS requests in the terminal as you browse, then exports them as HAR 1.2.', 'workflow.s2': 'Read it in the browser', 'workflow.d2': 'TraceLens opens that HAR locally: requests, headers, payloads, responses. No upload, no backend.', 'workflow.s3': 'Audit and harden', 'workflow.d3': 'The security audit lists findings with masked evidence and a one-line fix. WireVeil replays and diffs the same requests.' },
    tr: { 'nav.top': 'Yukarı dön', 'contact.copy': 'E-postayı kopyala', 'contact.copied': 'Kopyalandı', 'card.metaTL': 'Açık kaynak · TypeScript', 'card.metaWV': 'Açık kaynak · Go', 'workflow.h': 'İş Akışı', 'workflow.sub': 'Trafiği yakalamadan güvenlik denetimine: iki araç birlikte nasıl çalışır?', 'workflow.s1': 'Trafiği yakala', 'workflow.d1': 'WireVeil, gezinirken HTTP/HTTPS isteklerini terminalde kaydeder ve HAR 1.2 olarak dışa aktarır.', 'workflow.s2': 'Tarayıcıda oku', 'workflow.d2': 'TraceLens bu HAR dosyasını yerelde açar: istekler, başlıklar, yükler, yanıtlar. Yükleme yok, sunucu yok.', 'workflow.s3': 'Denetle ve sağlamlaştır', 'workflow.d3': 'Güvenlik denetimi bulguları maskeli kanıt ve tek satırlık çözümle listeler. WireVeil aynı istekleri yeniden oynatır ve karşılaştırır.' }
  };
  const root = document.documentElement;
  const langSwitch = document.getElementById('langSwitch');
  const metaDesc = document.querySelector('meta[name="description"]');
  function detectLang() { const prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || '']; for (const p of prefs) { const code = String(p || '').toLowerCase(); if (code === 'tr' || code.startsWith('tr-')) return 'tr'; if (code === 'en' || code.startsWith('en-')) return 'en'; } return 'en'; }
  const urlLang = (() => { try { return new URLSearchParams(location.search).get('lang'); } catch (e) { return null; } })();
  const savedLang = localStorage.getItem('e3ho7.lang');
  let currentLang;
  if (urlLang === 'tr' || urlLang === 'en') { currentLang = urlLang; try { localStorage.setItem('e3ho7.lang', currentLang); } catch (e) {} }
  else if (savedLang === 'tr' || savedLang === 'en') { currentLang = savedLang; }
  else { currentLang = detectLang(); }

  function t(key, fallback) {
    const extra = UI_EXTRA[currentLang] || {};
    if (typeof extra[key] === 'string') return extra[key];
    const dict = I18N[currentLang] || {};
    if (typeof dict[key] === 'string') return dict[key];
    if (I18N.en && typeof I18N.en[key] === 'string') return I18N.en[key];
    return fallback != null ? fallback : '';
  }

  function translateScope(scope) {
    scope.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = t(el.dataset.i18n, el.innerHTML); });
    scope.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria, el.getAttribute('aria-label'))); });
    scope.querySelectorAll('[data-i18n-title]').forEach((el) => { el.setAttribute('title', t(el.dataset.i18nTitle, el.getAttribute('title'))); });
    scope.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.setAttribute('alt', t(el.dataset.i18nAlt, el.getAttribute('alt'))); });
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    root.lang = currentLang;
    root.classList.toggle('lang-tr', currentLang === 'tr');
    if (persist) localStorage.setItem('e3ho7.lang', currentLang);
    document.title = t('meta.title', document.title);
    if (metaDesc) metaDesc.setAttribute('content', t('meta.desc', metaDesc.getAttribute('content')));
    translateScope(document);
    renderVisits();
    document.querySelectorAll('template').forEach((tpl) => translateScope(tpl.content));
    document.querySelectorAll('.lang-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === currentLang)));
    if (langSwitch) langSwitch.setAttribute('data-lang', currentLang);
    if (persist) {
      try { const u = new URL(location.href); u.searchParams.set('lang', currentLang); history.replaceState(null, '', u); } catch (e) {}
    }
    syncMenuLabel();
    updateDialogMeta();
    renderRepoMeta();
    root.classList.add('lang-ready');
  }

  if (langSwitch) {
    langSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('.lang-btn');
      if (!btn || btn.dataset.lang === currentLang) return;
      applyLanguage(btn.dataset.lang, true);
    });
  }

  // ---- theme ----
  const savedTheme = localStorage.getItem('e3ho7.theme');
  let light;
  if (savedTheme === 'light' || savedTheme === 'dark') { light = savedTheme === 'light'; }
  else { light = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches); }
  root.classList.toggle('light', light);
  const themeBtn = document.getElementById('themeBtn');
  const themeColor = document.getElementById('themeColor');
  const syncThemeColor = () => { themeColor.content = root.classList.contains('light') ? '#f5f6f8' : '#0b0c0f'; };
  syncThemeColor();
  themeBtn.addEventListener('click', () => {
    const nowLight = !root.classList.contains('light');
    root.classList.toggle('light', nowLight);
    localStorage.setItem('e3ho7.theme', nowLight ? 'light' : 'dark');
    syncThemeColor();
    themeBtn.classList.remove('pop');
    void themeBtn.offsetWidth;
    themeBtn.classList.add('pop');
  });
  themeBtn.addEventListener('animationend', () => themeBtn.classList.remove('pop'));
  const themeMql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
  if (themeMql) {
    const onSystemTheme = () => {
      if (localStorage.getItem('e3ho7.theme')) return;
      root.classList.toggle('light', themeMql.matches);
      syncThemeColor();
    };
    if (typeof themeMql.addEventListener === 'function') themeMql.addEventListener('change', onSystemTheme);
    else if (typeof themeMql.addListener === 'function') themeMql.addListener(onSystemTheme);
  }

  // ---- mobile menu ----
  const navRight = document.getElementById('navRight');
  const menuBtn = document.getElementById('menuBtn');
  function syncMenuLabel() {
    const open = navRight.classList.contains('open');
    menuBtn.setAttribute('aria-label', t(open ? 'nav.menuClose' : 'nav.menuOpen', open ? 'Close menu' : 'Open menu'));
  }
  const closeMenu = () => {
    if (!navRight.classList.contains('open')) return;
    navRight.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    syncMenuLabel();
  };
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = navRight.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    syncMenuLabel();
  });
  document.getElementById('navLinks').addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) closeMenu();
  });
  document.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // ---- relocate nav controls into mobile menu ----
  const navControls = document.getElementById('navControls');
  function layoutNavControls() {
    if (!navControls || !navLinks || !navRight || !menuBtn) return;
    const mobile = window.matchMedia('(max-width: 720px)').matches;
    if (mobile) {
      if (navControls.parentElement !== navLinks) navLinks.appendChild(navControls);
    } else {
      if (navControls.parentElement !== navRight) navRight.insertBefore(navControls, menuBtn);
    }
  }
  layoutNavControls();
  window.addEventListener('resize', layoutNavControls);

  // ---- header state ----
  const header = document.querySelector('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // ---- active nav link (scroll spy) ----
  const navLinkEls = Array.from(document.querySelectorAll('.nav-link'));
  const spySections = navLinkEls.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  let spyQueued = false;
  function updateActiveNav() {
    spyQueued = false;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const marker = window.scrollY + Math.min(window.innerHeight * 0.4, 320);
    let activeId = spySections.length ? spySections[0].id : null;
    if (atBottom && spySections.length) {
      activeId = spySections[spySections.length - 1].id;
    } else {
      for (const sec of spySections) {
        if (sec.offsetTop <= marker) activeId = sec.id; else break;
      }
    }
    navLinkEls.forEach((a) => {
      const on = a.getAttribute('href') === '#' + activeId;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  const queueActiveNav = () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(updateActiveNav); } };
  addEventListener('scroll', queueActiveNav, { passive: true });
  addEventListener('resize', queueActiveNav);
  updateActiveNav();

  // ---- back to top ----
  const toTop = document.getElementById('toTop');
  if (toTop) {
    const onTopScroll = () => toTop.classList.toggle('show', window.scrollY > 600);
    onTopScroll();
    addEventListener('scroll', onTopScroll, { passive: true });
    toTop.addEventListener('click', () => {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      const brand = document.querySelector('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  // ---- copy email ----
  document.querySelectorAll('.copy-btn').forEach((copyBtn) => {
    const copyLabel = copyBtn.querySelector('.copy-label');
    const iconEl = copyBtn.querySelector('svg');
    const originalIcon = iconEl ? iconEl.outerHTML : '';
    const checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    let copyTimer = null;
    const showCopied = () => {
      copyBtn.classList.add('copied');
      if (iconEl) iconEl.outerHTML = checkIcon;
      const msg = t('contact.copied', 'Copied');
      if (copyLabel) copyLabel.textContent = msg;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove('copied');
        const restored = copyBtn.querySelector('svg');
        if (restored) restored.outerHTML = originalIcon;
        if (copyLabel) copyLabel.textContent = t('contact.copy', 'Copy email');
      }, 2000);
    };
    copyBtn.addEventListener('click', async () => {
      const text = copyBtn.dataset.email || 'e3ho7@proton.me';
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); ok = true; }
      } catch (e) { ok = false; }
      if (!ok) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
      }
      if (ok) showCopied();
    });
  });

  // ---- scroll reveal ----
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // ---- terminal flow reveal ----
  document.querySelectorAll('.tui').forEach((tui) => tui.classList.add('tui-pending'));
  if ('IntersectionObserver' in window) {
    const tio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('tui-in'); entry.target.classList.remove('tui-pending'); tio.unobserve(entry.target); }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.tui').forEach((el) => tio.observe(el));
  } else {
    document.querySelectorAll('.tui').forEach((el) => { el.classList.remove('tui-pending'); el.classList.add('tui-in'); });
  }

  // ---- project details ----
  const dialog = document.getElementById('projectDialog');
  const dialogBody = document.getElementById('dialogBody');
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogKind = document.getElementById('dialogKind');
  const dialogIcon = document.getElementById('dialogIcon');
  const projects = {
    tracelens: { name: 'TraceLens', kind: 'Client-side HAR & HTTP security analyzer', icon: 'TL', template: 'detail-tracelens' },
    wireveil: { name: 'WireVeil', kind: 'Terminal MITM HTTP/HTTPS proxy in Go', icon: 'WV', template: 'detail-wireveil' }
  };
  let lastTrigger = null;
  let activeProject = null;
  function updateDialogMeta() {
    if (!activeProject) return;
    const project = projects[activeProject];
    if (!project) return;
    dialogTitle.textContent = t('project.' + activeProject + '.name', project.name);
    dialogKind.textContent = t('project.' + activeProject + '.kind', project.kind);
  }
  function openProject(key, trigger) {
    const project = projects[key];
    if (!project || !dialog || typeof dialog.showModal !== 'function') return;
    const template = document.getElementById(project.template);
    if (!template) return;
    lastTrigger = trigger || null;
    activeProject = key;
    dialogIcon.textContent = project.icon;
    updateDialogMeta();
    dialogBody.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  function closeProject() {
    if (dialog.open) dialog.close();
  }
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    activeProject = null;
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  });
  document.getElementById('dialogClose').addEventListener('click', closeProject);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) closeProject(); });
  document.querySelectorAll('.details-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.dataset.project, btn));
  });
  document.querySelectorAll('.card[data-project]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      openProject(card.dataset.project, card.querySelector('.details-btn'));
    });
  });

  // ---- live GitHub repo metadata ----
  function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  const repoMeta = {};
  function renderRepoMeta() {
    const locale = currentLang === 'tr' ? 'tr-TR' : 'en-US';
    document.querySelectorAll('[data-repo-meta]').forEach((el) => {
      const repo = repoMeta[el.dataset.repoMeta];
      if (!repo) return;
      const parts = [];
      const lic = repo.license && (repo.license.spdx_id || repo.license.name);
      if (lic && lic !== 'NOASSERTION') parts.push(escapeHtml(lic));
      if (repo.language) parts.push(escapeHtml(repo.language));
      if (typeof repo.stargazers_count === 'number' && repo.stargazers_count > 0) parts.push('★ ' + repo.stargazers_count);
      if (repo.pushed_at) {
        const d = new Date(repo.pushed_at);
        if (!isNaN(d)) {
          const datePart = (currentLang === 'tr' ? 'güncellendi ' : 'updated ') + d.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
          parts.push('<span class="repo-meta-date">' + escapeHtml(datePart) + '</span>');
        }
      }
      if (parts.length) el.innerHTML = parts.join(' · ');
    });
  }
  (async () => {
    const metas = document.querySelectorAll('[data-repo-meta]');
    await Promise.all(Array.from(metas).map(async (el) => {
      const name = el.dataset.repoMeta;
      try {
        const res = await fetch('https://api.github.com/repos/e3ho7/' + name, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) return;
        const repo = await res.json();
        if (!repo || repo.full_name !== 'e3ho7/' + name) return;
        repoMeta[name] = repo;
        renderRepoMeta();
      } catch { /* keep static fallback */ }
    }));
  })();

  // ---- visitor counter (Abacus, keyless, no IP stored) ----
  const visitEl = document.getElementById('visitCount');
  let lastVisitCount = null;
  function renderVisits() {
    if (!visitEl || lastVisitCount == null) return;
    const label = currentLang === 'tr' ? 'Ziyaret' : 'Visits';
    const num = Number(lastVisitCount).toLocaleString(currentLang === 'tr' ? 'tr-TR' : 'en-US');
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

  // ---- apply language on load ----
  applyLanguage(currentLang, false);
  const detailsReady = window.__detailsReady || Promise.resolve();
  detailsReady.then(() => applyLanguage(currentLang, false));
