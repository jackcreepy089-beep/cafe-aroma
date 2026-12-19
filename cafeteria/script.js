/**
 * CAFÉ AROMA - Main JavaScript
 * Handles: Mobile nav, Menu tabs, Smooth scroll, Header scroll effect, Intersection Observer animations
 */

(function() {
  'use strict';

  // ========================================
  // DOM ELEMENTS
  // ========================================
  const header = document.querySelector('.header');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');
  const hero = document.querySelector('.hero');

  // ========================================
  // HEADER SCROLL EFFECT
  // ========================================
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateHeader() {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ========================================
  // MOBILE NAVIGATION
  // ========================================
  function toggleMobileNav() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
    document.body.style.overflow = isExpanded ? '' : 'hidden';
  }

  function closeMobileNav() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', toggleMobileNav);

  // Close mobile nav when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        closeMobileNav();
      }
    });
  });

  // Close mobile nav on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMobileNav();
      navToggle.focus();
    }
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
      closeMobileNav();
    }
  });

  // ========================================
  // MENU TABS
  // ========================================
  function activateTab(tab) {
    const targetId = tab.getAttribute('aria-controls');

    // Update tabs
    menuTabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    // Update panels
    menuPanels.forEach(panel => {
      panel.classList.remove('active');
      panel.hidden = true;
    });
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) {
      targetPanel.classList.add('active');
      targetPanel.hidden = false;
    }
  }

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab));

    // Keyboard navigation for tabs
    tab.addEventListener('keydown', (e) => {
      const tabsArray = Array.from(menuTabs);
      const currentIndex = tabsArray.indexOf(tab);
      let newIndex = currentIndex;

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          newIndex = (currentIndex + 1) % tabsArray.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          newIndex = (currentIndex - 1 + tabsArray.length) % tabsArray.length;
          break;
        case 'Home':
          e.preventDefault();
          newIndex = 0;
          break;
        case 'End':
          e.preventDefault();
          newIndex = tabsArray.length - 1;
          break;
        default:
          return;
      }

      tabsArray[newIndex].focus();
      activateTab(tabsArray[newIndex]);
    });
  });

  // ========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ========================================
  function smoothScroll(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;

    const headerHeight = header.offsetHeight;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }

  // Handle all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const targetId = href.slice(1);
      const target = document.getElementById(targetId);

      if (target) {
        e.preventDefault();
        smoothScroll(targetId);

        // Update URL without scrolling
        history.pushState(null, null, href);
      }
    });
  });

  // ========================================
  // INTERSECTION OBSERVER FOR ANIMATIONS
  // ========================================
  const animatedElements = document.querySelectorAll(
    '.menu-item, .value, .contact-item, .stat, .hero-title, .hero-description, .hero-actions, .hero-stats, .about-text p, .about-values, .order-content'
  );

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));

  // ========================================
  // HERO COFFEE CUP STEAM ANIMATION
  // ========================================
  const steamPaths = document.querySelectorAll('.steam-path');
  let steamAnimationId = null;

  function animateSteam() {
    steamPaths.forEach((path, index) => {
      // Randomize animation slightly
      const duration = 3000 + Math.random() * 1000;
      const delay = index * 300 + Math.random() * 500;

      path.style.animation = `steam-rise ${duration}ms ease-in-out ${delay}ms infinite`;
    });
  }

  // Define steam animation via CSS injection
  const steamStyle = document.createElement('style');
  steamStyle.textContent = `
    @keyframes steam-rise {
      0% {
        transform: translateY(0) scale(1);
        opacity: 0.6;
      }
      50% {
        transform: translateY(-20px) scale(1.1);
        opacity: 0.3;
      }
      100% {
        transform: translateY(-40px) scale(1.2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(steamStyle);

  // Start steam animation when hero is visible
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSteam();
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (hero) {
    heroObserver.observe(hero);
  }

  // ========================================
  // ROASTER ANIMATION
  // ========================================
  const roasterSteam = document.querySelectorAll('.roaster-steam path');

  function animateRoasterSteam() {
    roasterSteam.forEach((path, index) => {
      const duration = 2500 + Math.random() * 800;
      const delay = index * 200;
      path.style.animation = `roaster-steam ${duration}ms ease-in-out ${delay}ms infinite`;
    });
  }

  const roasterStyle = document.createElement('style');
  roasterStyle.textContent = `
    @keyframes roaster-steam {
      0% {
        transform: translateY(0) translateX(0) scale(1);
        opacity: 0.5;
      }
      30% {
        transform: translateY(-10px) translateX(-5px) scale(1.05);
        opacity: 0.3;
      }
      60% {
        transform: translateY(-20px) translateX(3px) scale(1.1);
        opacity: 0.2;
      }
      100% {
        transform: translateY(-35px) translateX(0) scale(1.15);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(roasterStyle);

  const aboutSection = document.querySelector('.about');
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateRoasterSteam();
        aboutObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (aboutSection) {
    aboutObserver.observe(aboutSection);
  }

  // ========================================
  // PARALLAX EFFECT FOR HERO BACKGROUND
  // ========================================
  let parallaxTicking = false;

  function updateParallax() {
    const scrollY = window.scrollY;
    const heroHeight = hero ? hero.offsetHeight : 0;

    if (scrollY < heroHeight) {
      const heroBackground = document.querySelector('.hero-background');
      if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    }
    parallaxTicking = false;
  }

  function onParallaxScroll() {
    if (!parallaxTicking) {
      window.requestAnimationFrame(updateParallax);
      parallaxTicking = true;
    }
  }

  // Only enable parallax on desktop
  if (window.innerWidth > 768) {
    window.addEventListener('scroll', onParallaxScroll, { passive: true });
  }

  // ========================================
  // RESIZE HANDLER
  // ========================================
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      // Close mobile nav on resize to desktop
      if (window.innerWidth >= 768 && navMenu.classList.contains('active')) {
        closeMobileNav();
      }
    }, 150);
  });

  // ========================================
  // PERFORMANCE: DEBOUNCE SCROLL HANDLERS
  // ========================================
  // Already handled via requestAnimationFrame above

  // ========================================
  // ACCESSIBILITY: FOCUS TRAP FOR MOBILE NAV
  // ========================================
  function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    function handleTab(e) {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }

    element.addEventListener('keydown', handleTab);
    return () => element.removeEventListener('keydown', handleTab);
  }

  // Apply focus trap when mobile nav is open
  const focusTrapCleanup = trapFocus(navMenu);
  const originalToggle = toggleMobileNav;
  toggleMobileNav = function() {
    originalToggle();
    if (navMenu.classList.contains('active')) {
      // Focus first link when opening
      setTimeout(() => {
        const firstLink = navMenu.querySelector('.nav-link');
        if (firstLink) firstLink.focus();
      }, 100);
    }
  };

  // ========================================
  // LAZY LOAD IMAGES (if any added later)
  // ========================================
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      img.loading = 'lazy';
    });
  } else {
    // Fallback for browsers without native lazy loading
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // ========================================
  // WHATSAPP TRACKING (optional analytics)
  // ========================================
  document.querySelectorAll('.btn-whatsapp, a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
      // Track WhatsApp clicks if analytics are implemented
      if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
          event_category: 'engagement',
          event_label: link.textContent.trim()
        });
      }
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact');
      }
    });
  });

  // ========================================
  // INITIALIZATION COMPLETE
  // ========================================
  // Log successful initialization in development
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('☕ Café Aroma - Script initialized successfully');
  }

})();