/**
 * Confetti Burst Animation - One-Line Snippet
 * 
 * This script provides a confetti burst effect on button hover
 * Similar to Hotjar analytics integration - one line of code to add the effect
 * 
 * Usage: Add this script tag to your theme's layout/theme.liquid file:
 * <script src="https://your-domain.com/confetti-snippet.js"></script>
 */

(function() {
  'use strict';

  // Prevent multiple initializations
  if (window.__CONFETTI_SNIPPET_LOADED__) {
    return;
  }
  window.__CONFETTI_SNIPPET_LOADED__ = true;

  // Load GSAP from CDN if not already loaded
  function loadGSAP() {
    return new Promise((resolve, reject) => {
      if (window.gsap) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load GSAP'));
      document.head.appendChild(script);
    });
  }

  // Confetti burst animation function
  function createConfetti(element, settings = {}) {
    const colors = ["#FF595E", "#FFCA3A", "#8AC926", "#1982C4", "#6A4C93"];
    const numConfetti = Math.round(25 * (settings.range !== undefined ? settings.range : 1));
    const startOpacity = settings.opacity !== undefined ? settings.opacity : 1;

    // Get button dimensions
    const rect = element.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    for (let i = 0; i < numConfetti; i++) {
      const confetti = document.createElement("span");
      confetti.classList.add("confetti-piece");
      element.appendChild(confetti);

      // Random size + color
      gsap.set(confetti, {
        position: "absolute",
        left: `${centerX}px`,
        top: `${centerY}px`,
        width: gsap.utils.random(5, 9),
        height: gsap.utils.random(5, 9),
        backgroundColor: gsap.utils.random(colors),
        borderRadius: "2px",
        pointerEvents: "none",
        opacity: startOpacity,
        zIndex: 1000
      });

      // Pick random angle (all around circle)
      const angle = gsap.utils.random(0, Math.PI * 2);
      const baseDistance = gsap.utils.random(50, 120);
      const distance = baseDistance * (settings.range !== undefined ? settings.range : 1);

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      // Animate outward
      const baseDuration = gsap.utils.random(0.8, 1.6);
      gsap.to(confetti, {
        duration: baseDuration / (settings.speed || 1),
        x: x,
        y: y,
        rotation: gsap.utils.random(0, 360),
        opacity: 1,
        ease: settings.ease || "power2.out",
        delay: settings.delay || 0,
        onComplete: () => confetti.remove()
      });
    }
  }

  // Initialize confetti animation on buttons
  function initConfettiAnimation() {
    const buttonSelectors = [
      'button',
      '.btn', 
      '.button',
      'input[type="submit"]',
      'input[type="button"]',
      'a[role="button"]',
      'a[href*="add-to-cart"]',
      'a[href*="checkout"]',
      '.product-form__cart-submit',
      '.btn--primary',
      '.btn--secondary'
    ];

    const buttons = document.querySelectorAll(buttonSelectors.join(','));

    buttons.forEach((btn) => {
      if (btn.dataset.confettiWired === '1') return;
      btn.dataset.confettiWired = '1';

      // Ensure button has relative positioning for confetti
      const computedStyle = getComputedStyle(btn);
      if (computedStyle.position === 'static') {
        btn.style.position = 'relative';
      }
      btn.style.overflow = 'visible';

      btn.addEventListener('mouseenter', () => {
        if (window.gsap) {
          createConfetti(btn, {
            speed: 1,
            range: 1,
            opacity: 1,
            ease: "power2.out"
          });
        }
      });
    });
  }

  // Handle dynamic content (AJAX loaded buttons, etc.)
  function handleDynamicContent() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // Element node
            // Check if the added node itself is a button
            const buttonSelectors = [
              'button',
              '.btn', 
              '.button',
              'input[type="submit"]',
              'input[type="button"]',
              'a[role="button"]',
              'a[href*="add-to-cart"]',
              'a[href*="checkout"]',
              '.product-form__cart-submit',
              '.btn--primary',
              '.btn--secondary'
            ];
            
            if (node.matches && node.matches(buttonSelectors.join(','))) {
              setTimeout(() => {
                if (node.dataset.confettiWired !== '1') {
                  node.dataset.confettiWired = '1';
                  if (getComputedStyle(node).position === 'static') {
                    node.style.position = 'relative';
                  }
                  node.style.overflow = 'visible';
                  
                  node.addEventListener('mouseenter', () => {
                    if (window.gsap) {
                      createConfetti(node, {
                        speed: 1,
                        range: 1,
                        opacity: 1,
                        ease: "power2.out"
                      });
                    }
                  });
                }
              }, 100);
            }

            // Check for buttons within the added node
            const innerButtons = node.querySelectorAll ? node.querySelectorAll(buttonSelectors.join(',')) : [];
            innerButtons.forEach((btn) => {
              setTimeout(() => {
                if (btn.dataset.confettiWired !== '1') {
                  btn.dataset.confettiWired = '1';
                  if (getComputedStyle(btn).position === 'static') {
                    btn.style.position = 'relative';
                  }
                  btn.style.overflow = 'visible';
                  
                  btn.addEventListener('mouseenter', () => {
                    if (window.gsap) {
                      createConfetti(btn, {
                        speed: 1,
                        range: 1,
                        opacity: 1,
                        ease: "power2.out"
                      });
                    }
                  });
                }
              }, 100);
            });
          }
        });
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  // Handle Shopify theme events
  function handleShopifyEvents() {
    // Theme Editor section reloads
    document.addEventListener('shopify:section:load', (e) => {
      setTimeout(() => {
        const buttons = e.target.querySelectorAll('button, .btn, .button, input[type="submit"], input[type="button"], a[role="button"]');
        buttons.forEach((btn) => {
          if (btn.dataset.confettiWired !== '1') {
            btn.dataset.confettiWired = '1';
            if (getComputedStyle(btn).position === 'static') {
              btn.style.position = 'relative';
            }
            btn.style.overflow = 'visible';
            
            btn.addEventListener('mouseenter', () => {
              if (window.gsap) {
                createConfetti(btn, {
                  speed: 1,
                  range: 1,
                  opacity: 1,
                  ease: "power2.out"
                });
              }
            });
          }
        });
      }, 100);
    });
  }

  // Main initialization function
  function init() {
    loadGSAP()
      .then(() => {
        initConfettiAnimation();
        handleDynamicContent();
        handleShopifyEvents();
        
        console.log('🎉 Confetti Burst Animation loaded successfully!');
      })
      .catch((error) => {
        console.error('❌ Failed to load Confetti Animation:', error);
      });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Handle page navigation (SPA/theme changes)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      setTimeout(init, 100);
    }
  });

})();
