/**
 * Tiffany's Thai Massage - Luxury Wellness Website
 * Vanilla JavaScript - Production Ready
 */

(function() {
  'use strict';

  // DOM Elements
  const nav = document.getElementById('nav');
  const hero = document.getElementById('hero');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileClose = document.getElementById('mobileClose');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu-link, .mobile-menu-cta');
  const scrollDown = document.getElementById('scrollDown');
  const floatingCta = document.getElementById('floatingCta');
  const testimonials = document.querySelectorAll('.testimonial');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');
  
  let currentTestimonial = 0;
  let testimonialInterval;

  // Initialize
  function init() {
    // Mark hero as loaded for animations
    setTimeout(() => {
      hero?.classList.add('loaded');
    }, 100);

    // Setup event listeners
    setupNavigation();
    setupMobileMenu();
    setupScrollAnimations();
    setupTestimonials();
    setupSmoothScroll();
    
    // Initial state checks
    handleScroll();
  }

  // Navigation scroll effect
  function setupNavigation() {
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  function handleScroll() {
    const scrollY = window.scrollY;
    
    // Nav background
    if (scrollY > 50) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
    
    // Floating CTA visibility
    if (scrollY > 500) {
      floatingCta?.classList.add('visible');
    } else {
      floatingCta?.classList.remove('visible');
    }
  }

  // Mobile menu
  function setupMobileMenu() {
    mobileToggle?.addEventListener('click', () => {
      mobileMenu?.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    mobileClose?.addEventListener('click', closeMobileMenu);
    
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  function closeMobileMenu() {
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Scroll animations using Intersection Observer
  function setupScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, parseInt(delay));
        }
      });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      observer.observe(el);
    });
  }

  // Testimonials carousel
  function setupTestimonials() {
    if (testimonials.length === 0) return;

    // Start auto-rotation
    testimonialInterval = setInterval(nextTestimonial, 6000);

    // Dot click handlers
    testimonialDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToTestimonial(index);
        resetInterval();
      });
    });
  }

  function nextTestimonial() {
    const next = (currentTestimonial + 1) % testimonials.length;
    goToTestimonial(next);
  }

  function goToTestimonial(index) {
    // Update testimonials
    testimonials.forEach((t, i) => {
      t.classList.remove('active', 'prev');
      if (i === index) {
        t.classList.add('active');
      } else if (i < index) {
        t.classList.add('prev');
      }
    });

    // Update dots
    testimonialDots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });

    currentTestimonial = index;
  }

  function resetInterval() {
    clearInterval(testimonialInterval);
    testimonialInterval = setInterval(nextTestimonial, 6000);
  }

  // Smooth scroll for anchor links
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Scroll down button
    scrollDown?.addEventListener('click', () => {
      const atmosphere = document.getElementById('atmosphere');
      atmosphere?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Run initialization when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

