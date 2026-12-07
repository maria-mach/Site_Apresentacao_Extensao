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