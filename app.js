  // ---- theme ----
  const root = document.documentElement;
  const saved = localStorage.getItem('e3ho7.theme');
  const light = saved === 'light';
  root.classList.toggle('light', light);
  const themeColor = document.getElementById('themeColor');
  const syncThemeColor = () => { themeColor.content = root.classList.contains('light') ? '#f5f6f8' : '#0b0c0f'; };
  syncThemeColor();
  document.getElementById('themeBtn').addEventListener('click', () => {
    const nowLight = !root.classList.contains('light');
    root.classList.toggle('light', nowLight);
    localStorage.setItem('e3ho7.theme', nowLight ? 'light' : 'dark');
    syncThemeColor();
  });

  // ---- mobile menu ----
  const navRight = document.getElementById('navRight');
  const menuBtn = document.getElementById('menuBtn');
  const closeMenu = () => { navRight.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = navRight.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  document.getElementById('navLinks').addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) closeMenu();
  });
  document.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // ---- header state ----
  const header = document.querySelector('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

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
  function openProject(key, trigger) {
    const project = projects[key];
    if (!project || !dialog || typeof dialog.showModal !== 'function') return;
    const template = document.getElementById(project.template);
    if (!template) return;
    lastTrigger = trigger || null;
    dialogTitle.textContent = project.name;
    dialogKind.textContent = project.kind;
    dialogIcon.textContent = project.icon;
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

  // ---- live GitHub repo metadata (static fallback stays on failure) ----
  (async () => {
    const metas = document.querySelectorAll('[data-repo-meta]');
    await Promise.all(Array.from(metas).map(async (el) => {
      const name = el.dataset.repoMeta;
      try {
        const res = await fetch('https://api.github.com/repos/e3ho7/' + name, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) return;
        const repo = await res.json();
        if (!repo || repo.full_name !== 'e3ho7/' + name) return;
        const parts = [];
        if (repo.language) parts.push(repo.language);
        if (typeof repo.stargazers_count === 'number') parts.push('★ ' + repo.stargazers_count);
        if (repo.pushed_at) {
          const d = new Date(repo.pushed_at);
          if (!isNaN(d)) parts.push('updated ' + d.toLocaleDateString('en', { month: 'short', year: 'numeric' }));
        }
        if (parts.length) el.textContent = parts.join(' · ');
      } catch { /* keep static fallback */ }
    }));
  })();
