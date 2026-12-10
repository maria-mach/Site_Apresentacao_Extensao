/* ==========================================================================
   PROJETO DE EXTENSÃO — CURSO DE DESENVOLVIMENTO WEB FULL STACK
   Script compartilhado (script.js)
   Controla a abertura e o fechamento acessível do menu mobile.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!navToggle || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
  });

  // Fecha o menu ao clicar em qualquer link
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Fecha o menu com a tecla Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeMenu();
      navToggle.focus();
    }
  });

  // Garante o fechamento se a janela voltar para largura desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks.classList.contains('is-open')) {
      closeMenu();
    }
  });
});

/* ==========================================================================
   MODO CLARO / ESCURO (com localStorage e prefers-color-scheme)
   ========================================================================== */
(() => {
  const KEY = 'site_apresentacao_theme';
  const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  const getTheme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  const readSavedTheme = () => {
    try {
      const saved = localStorage.getItem(KEY) || localStorage.getItem('curso_php_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) { /* sem armazenamento */ }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme, save) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (save) {
      try {
        localStorage.setItem(KEY, theme);
        localStorage.setItem('curso_php_theme', theme);
      } catch (e) { /* sem armazenamento */ }
    }
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      const dark = theme === 'dark';
      btn.innerHTML = (dark ? ICON_SUN : ICON_MOON) + '<span>' + (dark ? 'Claro' : 'Escuro') + '</span>';
      btn.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro');
      btn.setAttribute('aria-pressed', String(dark));
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar || document.getElementById('theme-toggle-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'theme-toggle-btn';
    btn.className = 'theme-toggle';
    btn.addEventListener('click', () => {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
    });
    navbar.appendChild(btn);
    applyTheme(readSavedTheme(), false);
  });

  // Mantém o tema sincronizado ao usar Voltar/Avançar do navegador (bfcache) ou outra aba
  window.addEventListener('pageshow', () => applyTheme(readSavedTheme(), false));
  window.addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === 'curso_php_theme') applyTheme(readSavedTheme(), false);
  });
})();

/* ==========================================================================
   DINAMISMO: animações ao rolar, contadores, barras e filtros
   ========================================================================== */
(() => {
  document.documentElement.classList.add('js');

  document.addEventListener('DOMContentLoaded', () => {
    // Elementos que entram com animação ao rolar
    const auto = '.section-block, .project-header-card, .team-card, .info-card, .plan-card, .extra-card, .pillar-item, .synthesis-card, .video-wrapper, .about-text-card, .about-side-card';
    document.querySelectorAll(auto).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
    });

    const animateIn = (el) => {
      el.classList.add('is-visible');
      el.querySelectorAll('.progress-bar-fill').forEach((bar) => {
        bar.style.width = `${bar.dataset.width || 0}%`;
      });
      el.querySelectorAll('.count-up').forEach((c) => {
        const target = Number(c.dataset.target || 0);
        let n = 0;
        const step = setInterval(() => {
          n += 1;
          c.textContent = n;
          if (n >= target) clearInterval(step);
        }, 450);
      });
    };

    // Rede de segurança: nada fica invisível caso a animação não dispare
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach(animateIn);
    }, 2500);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { animateIn(e.target); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
      document.querySelectorAll('.progress-summary').forEach((el) => io.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach(animateIn);
    }

    // Filtro dos módulos (página Ações)
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const f = btn.dataset.filter;
        document.querySelectorAll('.plan-card[data-status]').forEach((card) => {
          card.classList.toggle('is-hidden', f !== 'all' && card.dataset.status !== f);
        });
      });
    });
  });
})();