/**
 * Bharat Darshan - Master Client Controller
 * Global Navigation, Mobile Menu, Scroll Animations, Keyboard Shortcuts, and UI Polish
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initMobileMenu();
    initScrollAnimations();
    initBackToTop();
    initKeyboardShortcuts();
    highlightActiveNavLink();
  });

  /**
   * Sticky Navbar Scroll State
   */
  function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /**
   * Mobile Hamburger Menu
   */
  function initMobileMenu() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
      toggleBtn.innerHTML = isOpen ? '✕' : '☰';
    });

    // Close when clicking any nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = '☰';
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = '☰';
      }
    });
  }

  /**
   * Subtle Scroll Reveal Animations using IntersectionObserver
   */
  function initScrollAnimations() {
    // Respect user's motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const animatableElements = document.querySelectorAll(
      '.culture-card, .state-card, .pillar-card, .detail-article-section, .quick-facts-strip, .hero-heading, .section-title'
    );

    if ('IntersectionObserver' in window && animatableElements.length > 0) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            obs.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });

      animatableElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
      });
    }
  }

  /**
   * Back to Top Floating Button
   */
  function initBackToTop() {
    let btn = document.querySelector('.back-to-top-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.className = 'back-to-top-btn';
      btn.innerHTML = '↑';
      btn.setAttribute('aria-label', 'Back to top');
      document.body.appendChild(btn);
    }

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /**
   * Global Keyboard Shortcuts (Pressing '/' navigates to or focuses search)
   */
  function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const searchInput = document.getElementById('cultural-search-input');
        if (searchInput) {
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          // If not on explore page, navigate to explore
          const pathPrefix = window.location.pathname.includes('/states/') || window.location.pathname.includes('/uts/') ? '../' : './';
          window.location.href = `${pathPrefix}explore.html`;
        }
      }
    });

    // Quick search trigger button in navbar
    const navSearchBtn = document.querySelector('.nav-search-btn');
    if (navSearchBtn) {
      navSearchBtn.addEventListener('click', () => {
        const searchInput = document.getElementById('cultural-search-input');
        if (searchInput) {
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          const pathPrefix = window.location.pathname.includes('/states/') || window.location.pathname.includes('/uts/') ? '../' : './';
          window.location.href = `${pathPrefix}explore.html`;
        }
      });
    }
  }

  /**
   * Highlight Active Navlink
   */
  function highlightActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href) {
        const cleanHref = href.replace('../', '').replace('./', '');
        if (currentPath.endsWith(cleanHref) || (cleanHref === 'index.html' && (currentPath.endsWith('/') || currentPath === ''))) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }
})();
