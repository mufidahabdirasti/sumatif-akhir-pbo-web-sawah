/* ========================================
   SAWAH MBAY — Main JavaScript
   ======================================== */

(function () {
  'use strict';

  /* ==========================================
     1. GRAIN PARTICLES
     ========================================== */
  const grainContainer = document.getElementById('grainContainer');
  let grainsActive = true;
  let grainInterval;
  const grainChars = ['🌾', '🍃', '🌿', '🌱', '✨'];

  function createGrain() {
    if (!grainsActive) return;
    const grain = document.createElement('div');
    grain.className = 'grain-particle';
    grain.textContent = grainChars[Math.floor(Math.random() * grainChars.length)];
    grain.style.left = Math.random() * 100 + 'vw';
    grain.style.animationDuration = (8 + Math.random() * 12) + 's';
    grain.style.opacity = 0.3 + Math.random() * 0.4;
    grain.style.fontSize = (0.6 + Math.random() * 0.8) + 'rem';
    grainContainer.appendChild(grain);
    grain.addEventListener('animationend', () => grain.remove());
  }

  function startGrains() {
    grainInterval = setInterval(createGrain, 1200);
  }

  function stopGrains() {
    clearInterval(grainInterval);
    grainContainer.innerHTML = '';
  }

  function toggleGrains() {
    grainsActive = !grainsActive;
    const label = document.getElementById('grainLabel');
    if (grainsActive) {
      startGrains();
      if (label) label.textContent = 'Partikel ON';
    } else {
      stopGrains();
      if (label) label.textContent = 'Partikel OFF';
    }
  }

  // Init grains
  startGrains();
  createGrain();
  createGrain();
  createGrain();

  // Bind toggle buttons
  document.getElementById('grainToggle').addEventListener('click', toggleGrains);
  document.getElementById('grainToggleMobile').addEventListener('click', toggleGrains);

  /* ==========================================
     2. MOBILE MENU
     ========================================== */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuPanel = document.getElementById('menuPanel');
  let menuOpen = false;

  function toggleMenu() {
    menuOpen = !menuOpen;
    if (menuOpen) {
      mobileMenu.classList.add('pointer-events-auto');
      mobileMenu.classList.remove('pointer-events-none');
      menuOverlay.style.opacity = '1';
      menuPanel.style.transform = 'translateX(0)';
    } else {
      menuOverlay.style.opacity = '0';
      menuPanel.style.transform = 'translateX(100%)';
      setTimeout(() => {
        mobileMenu.classList.remove('pointer-events-auto');
        mobileMenu.classList.add('pointer-events-none');
      }, 300);
    }
  }

  menuBtn.addEventListener('click', toggleMenu);
  menuOverlay.addEventListener('click', toggleMenu);
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => { if (menuOpen) toggleMenu(); });
  });

  /* ==========================================
     3. NAVBAR SCROLL EFFECT
     ========================================== */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.style.borderBottom = '1px solid rgba(38,38,38,0.5)';
    } else {
      navbar.style.borderBottom = 'none';
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);

  /* ==========================================
     4. SCROLL ANIMATIONS (IntersectionObserver)
     ========================================== */
  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-visible');

          // Trigger progress bars inside
          entry.target.querySelectorAll('.progress-bar').forEach(bar => {
            const width = bar.dataset.width;
            if (width) bar.style.width = width + '%';
          });
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.scroll-hidden').forEach(el => scrollObserver.observe(el));

  /* ==========================================
     5. COUNTER ANIMATION
     ========================================== */
  function animateCounter(counter) {
    const target = parseInt(counter.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(eased * target).toLocaleString('id-ID');
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString('id-ID');
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  /* ==========================================
     6. GALLERY FILTER
     ========================================== */
  const filterBtns = document.querySelectorAll('.gallery-filter');
  const galleryItems = document.querySelectorAll('.gallery-item');

  function updateFilterStyle() {
    filterBtns.forEach(btn => {
      if (btn.classList.contains('active')) {
        btn.style.background = 'rgba(163,230,53,0.15)';
        btn.style.color = '#a3e635';
        btn.style.border = '1px solid rgba(163,230,53,0.3)';
      } else {
        btn.style.background = 'rgba(38,38,38,0.5)';
        btn.style.color = '#a3a3a3';
        btn.style.border = '1px solid rgba(38,38,38,0.5)';
      }
    });
  }

  updateFilterStyle();

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateFilterStyle();

      // Filter items
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });

  /* ==========================================
     7. SEASON TABS
     ========================================== */
  const seasonTabs = document.querySelectorAll('.season-tab');
  const tabContents = document.querySelectorAll('.tab-content');

  function updateTabStyle() {
    seasonTabs.forEach(tab => {
      if (tab.classList.contains('active')) {
        tab.style.background = 'rgba(163,230,53,0.15)';
        tab.style.color = '#a3e635';
        tab.style.border = '1px solid rgba(163,230,53,0.3)';
      } else {
        tab.style.background = 'rgba(38,38,38,0.5)';
        tab.style.color = '#a3a3a3';
        tab.style.border = '1px solid rgba(38,38,38,0.5)';
      }
    });
  }

  updateTabStyle();

  seasonTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      seasonTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      updateTabStyle();

      const season = tab.dataset.season;
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === 'tab-' + season) {
          content.classList.add('active');
          // Re-trigger progress bars
          content.querySelectorAll('.progress-bar').forEach(bar => {
            bar.style.width = '0%';
            setTimeout(() => {
              bar.style.width = bar.dataset.width + '%';
            }, 100);
          });
        }
      });
    });
  });

  // Init active tab progress bars
  setTimeout(() => {
    document.querySelectorAll('.tab-content.active .progress-bar').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 500);

  /* ==========================================
     8. WEATHER WIDGET
     ========================================== */
  const weatherConditions = [
    { icon: '🌤️', temp: '28°C', desc: 'Cerah berawan', humidity: '72%', wind: '12 km/h', vis: '10 km' },
    { icon: '⛅', temp: '26°C', desc: 'Berawan sebagian', humidity: '78%', wind: '8 km/h', vis: '8 km' },
    { icon: '🌧️', temp: '24°C', desc: 'Hujan ringan', humidity: '88%', wind: '15 km/h', vis: '5 km' },
    { icon: '☀️', temp: '31°C', desc: 'Cerah', humidity: '65%', wind: '10 km/h', vis: '12 km' },
    { icon: '🌦️', temp: '27°C', desc: 'Hujan siang', humidity: '82%', wind: '14 km/h', vis: '6 km' },
  ];

  function updateWeather() {
    const c = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    document.getElementById('weatherIcon').textContent = c.icon;
    document.getElementById('weatherTemp').textContent = c.temp;
    document.getElementById('weatherDesc').textContent = c.desc;
    document.getElementById('weatherHumidity').textContent = c.humidity;
    document.getElementById('weatherWind').textContent = c.wind;
    document.getElementById('weatherVisibility').textContent = c.vis;

    const now = new Date();
    document.getElementById('weatherTime').textContent = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  updateWeather();
  setInterval(updateWeather, 30000);

  /* ==========================================
     9. TOAST NOTIFICATION
     ========================================== */
  function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  /* ==========================================
     10. CONTACT FORM
     ========================================== */
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<span class="iconify animate-spin" data-icon="lucide:loader-2" data-width="16"></span> Mengirim...';
    submitBtn.disabled = true;

    setTimeout(() => {
      formMessage.classList.remove('hidden');
      formMessage.className = 'text-center text-sm py-2 rounded-lg bg-lime-500/10 border border-lime-500/30 text-lime-400';
      formMessage.textContent = `Terima kasih, ${name}! Pesan Anda telah terkirim.`;

      submitBtn.innerHTML = '<span class="iconify" data-icon="lucide:send" data-width="16"></span> Kirim Pesan';
      submitBtn.disabled = false;
      contactForm.reset();

      showToast('Pesan berhasil terkirim! 🎉');

      setTimeout(() => { formMessage.classList.add('hidden'); }, 5000);
    }, 1500);
  });

  /* ==========================================
     11. BACK TO TOP
     ========================================== */
  const backToTop = document.getElementById('backToTop');

  function handleBackToTopVisibility() {
    if (window.scrollY > 500) {
      backToTop.style.opacity = '1';
      backToTop.style.transform = 'translateY(0)';
      backToTop.style.pointerEvents = 'auto';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.transform = 'translateY(1rem)';
      backToTop.style.pointerEvents = 'none';
    }
  }

  window.addEventListener('scroll', handleBackToTopVisibility);

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================
     12. MAP CLICK
     ========================================== */
  document.getElementById('mapPlaceholder').addEventListener('click', () => {
    window.open('https://maps.google.com/?q=Mbay+Nagekeo+NTT', '_blank');
  });

  /* ==========================================
     13. ACTIVE NAV LINK ON SCROLL
     ========================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleActiveNavLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-lime-400');
      link.classList.add('text-neutral-400');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('text-lime-400');
        link.classList.remove('text-neutral-400');
      }
    });
  }

  window.addEventListener('scroll', handleActiveNavLink);

  /* ==========================================
     14. KEYBOARD SHORTCUT (Escape = close menu)
     ========================================== */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) toggleMenu();
  });

  /* ==========================================
     15. COMBINED SCROLL HANDLER
     ========================================== */
  // Already using individual listeners above for clarity,
  // but could be combined into one scroll handler for performance.

})();