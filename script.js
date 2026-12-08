/**
 * ============================================================================
 * JC SILVA — PERSONAL PORTFOLIO SCRIPT
 * Features:
 *   - Interactive Canvas: Tropical Ocean Waves & Ambient Sun Sparkles
 *   - 3D Card Tilt Engine with Specular Glare Reflection
 *   - Clean Micro-Interactions & Hover Feedback
 *   - Scroll Spy & Frosted Navigation Bar
 *   - Mobile Drawer Navigation
 *   - Skills Filter System
 *   - Project Case Study Modal Viewer
 *   - Contact Form Real-time Validation & Feedback Toast
 *   - Procedural Web Audio Beach Ambiance Synthesizer
 *   - IntersectionObserver Scroll Reveal Animations
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // 0. THEME TOGGLE (Sunlit Beach Light Mode / Moonlit Beach Dark Mode)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const THEME_STORAGE_KEY = 'jc-portfolio-theme';

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist = false) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);

    if (themeToggleBtn) {
      const isDark = resolved === 'dark';
      themeToggleBtn.setAttribute('aria-pressed', String(isDark));
      themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggleBtn.setAttribute('title', isDark ? 'Switch to Sunlit Beach (Light Mode)' : 'Switch to Moonlit Beach (Dark Mode)');
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, resolved);
      } catch (err) {
        // Ignore storage errors in restricted environments
      }
    }
  }

  applyTheme(getCurrentTheme(), false);

  themeToggleBtn?.addEventListener('click', () => {
    const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, true);
    if (typeof showToast === 'function') {
      showToast(nextTheme === 'dark' ? 'Moonlit Beach dark mode enabled' : 'Sunlit Beach light mode enabled');
    }
  });

  // ==========================================================================
  // 1. ENVIRONMENT CANVAS (Sunlit / Moonlit Beach Waves, Stars & Seafoam)
  // ==========================================================================
  const canvas = document.getElementById('beach-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let animationFrameId;
    let waveStep = 0;
    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    // Floating sunlight motes (light mode) / warm tropical fireflies (dark mode)
    const particleCount = Math.min(40, Math.floor(width / 32));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.4 + 1,
      speedY: Math.random() * 0.35 + 0.12,
      speedX: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.55 + 0.25,
      pulseSpeed: Math.random() * 0.025 + 0.01,
      pulseVal: Math.random() * Math.PI * 2,
    }));

    // Twinkling stars for Moonlit Beach dark mode
    const starCount = Math.min(75, Math.floor(width / 18));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.58,
      radius: Math.random() * 1.45 + 0.4,
      twinkleSpeed: Math.random() * 0.025 + 0.008,
      phase: Math.random() * Math.PI * 2,
    }));

    // Gentle distant coastal seagulls for Sunlit Beach light mode
    const birds = Array.from({ length: 4 }, (_, i) => ({
      x: Math.random() * width,
      y: height * (0.12 + i * 0.055),
      size: 7 + Math.random() * 4,
      speed: 0.28 + Math.random() * 0.22,
      flapPhase: Math.random() * Math.PI * 2,
      flapSpeed: 0.045 + Math.random() * 0.02,
    }));

    function handleResize() {
      const prevWidth = width;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (Math.abs(width - prevWidth) > 20) {
        stars.forEach((s) => {
          s.x = Math.random() * width;
          s.y = Math.random() * height * 0.58;
        });
      }
    }
    window.addEventListener('resize', handleResize, { passive: true });

    window.addEventListener('mousemove', (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    }, { passive: true });

    function drawWaves() {
      const isDark = getCurrentTheme() === 'dark';

      // Soft mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      if (isDark) {
        // Twinkling starry tropical night sky
        stars.forEach((s) => {
          s.phase += s.twinkleSpeed;
          const alpha = 0.2 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
          ctx.fill();
        });

        // Subtle moonbeam shimmer ribbons on ocean horizon
        const moonX = width * 0.86;
        for (let i = 0; i < 9; i++) {
          const shimmerY = height * 0.72 + i * 16;
          const shimmerWidth = 42 + i * 12 + Math.sin(waveStep * 1.4 + i) * 14;
          const shimmerAlpha = Math.max(0.03, 0.16 - i * 0.014);
          ctx.fillStyle = `rgba(186, 230, 253, ${shimmerAlpha.toFixed(3)})`;
          ctx.fillRect(moonX - shimmerWidth / 2, shimmerY, shimmerWidth, 2.5);
        }
      } else {
        // Gentle coastal seagulls gliding in daytime sky
        ctx.strokeStyle = 'rgba(15, 44, 79, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        birds.forEach((b) => {
          b.x += b.speed;
          b.flapPhase += b.flapSpeed;
          if (b.x > width + 40) {
            b.x = -40;
            b.y = height * (0.1 + Math.random() * 0.2);
          }
          const wingY = Math.sin(b.flapPhase) * (b.size * 0.45);
          ctx.beginPath();
          ctx.moveTo(b.x - b.size, b.y + wingY);
          ctx.quadraticCurveTo(b.x - b.size * 0.4, b.y - b.size * 0.35, b.x, b.y);
          ctx.quadraticCurveTo(b.x + b.size * 0.4, b.y - b.size * 0.35, b.x + b.size, b.y + wingY);
          ctx.stroke();
        });
      }

      // Render floating warm sunlight sparkles / night fireflies
      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.pulseVal += p.pulseSpeed;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        const currentAlpha = p.alpha * (0.55 + 0.45 * Math.sin(p.pulseVal));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(253, 224, 71, ${(currentAlpha * 0.55).toFixed(3)})`
          : `rgba(251, 191, 36, ${(currentAlpha * 0.48).toFixed(3)})`;
        ctx.fill();
      });

      // Layer 1: Distant deep ocean horizon tide
      drawSingleWave({
        yBase: height * 0.83,
        amplitude: 15,
        frequency: 0.0022,
        speed: 0.011,
        color: isDark ? 'rgba(14, 165, 233, 0.14)' : 'rgba(14, 165, 233, 0.13)',
        foamColor: isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.32)',
        phase: waveStep,
      });

      // Layer 2: Mid-range tropical turquoise swell with seafoam crest
      drawSingleWave({
        yBase: height * 0.88,
        amplitude: 18,
        frequency: 0.003,
        speed: 0.017,
        color: isDark ? 'rgba(6, 182, 212, 0.16)' : 'rgba(6, 182, 212, 0.16)',
        foamColor: isDark ? 'rgba(103, 232, 249, 0.36)' : 'rgba(255, 255, 255, 0.55)',
        phase: waveStep + 1.8,
      });

      // Layer 3: Foreground shoreline wash & foam edge
      drawSingleWave({
        yBase: height * 0.93,
        amplitude: 11,
        frequency: 0.0026,
        speed: 0.023,
        color: isDark ? 'rgba(12, 34, 58, 0.42)' : 'rgba(235, 212, 176, 0.38)',
        foamColor: isDark ? 'rgba(125, 211, 252, 0.28)' : 'rgba(255, 255, 255, 0.65)',
        phase: waveStep + 3.2,
      });

      waveStep += 0.02;
      animationFrameId = requestAnimationFrame(drawWaves);
    }

    function drawSingleWave({ yBase, amplitude, frequency, speed, color, foamColor, phase }) {
      ctx.beginPath();
      ctx.moveTo(0, height);
      const points = [];
      for (let x = 0; x <= width; x += 12) {
        // Cursor proximity wave bend
        const distToMouse = Math.abs(x - mouse.x);
        const mouseEffect = distToMouse < 220 ? (1 - distToMouse / 220) * 10 : 0;

        const y = yBase + Math.sin(x * frequency + phase * speed * 25) * amplitude + mouseEffect;
        points.push([x, y]);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();

      // Delicate seafoam / bioluminescent crest line along top edge
      if (foamColor && points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i][0], points[i][1]);
        }
        ctx.strokeStyle = foamColor;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    // Pause when page is hidden to save energy
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animationFrameId = requestAnimationFrame(drawWaves);
      }
    });

    drawWaves();
  }

  // ==========================================================================
  // 2. 3D CARD TILT ENGINE & SPECULAR GLARE
  // ==========================================================================
  const tiltCards = document.querySelectorAll('.tilt-card');
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  if (!isTouchDevice && tiltCards.length > 0) {
    tiltCards.forEach((card) => {
      const maxTilt = parseFloat(card.dataset.tiltMax) || 10;

      function onMouseMove(e) {
        const rect = card.getBoundingClientRect();
        const cardX = e.clientX - rect.left;
        const cardY = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((cardY - centerY) / centerY) * -maxTilt;
        const rotateY = ((cardX - centerX) / centerX) * maxTilt;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`;

        // Specular highlight positioning
        const glareX = (cardX / rect.width) * 100;
        const glareY = (cardY / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${glareX}%`);
        card.style.setProperty('--mouse-y', `${glareY}%`);
      }

      function onMouseLeave() {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      }

      function onMouseEnter() {
        card.style.transition = 'none';
      }

      card.addEventListener('mousemove', onMouseMove);
      card.addEventListener('mouseleave', onMouseLeave);
      card.addEventListener('mouseenter', onMouseEnter);
    });
  }



  // ==========================================================================
  // 4. FLOATING NAVBAR & SCROLL SPY
  // ==========================================================================
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Scroll Spy active state
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
      });
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ==========================================================================
  // 5. MOBILE DRAWER NAVIGATION
  // ==========================================================================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    mobileMenu?.classList.add('open');
    mobileMenu?.setAttribute('aria-hidden', 'false');
    hamburgerBtn?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu?.classList.remove('open');
    mobileMenu?.setAttribute('aria-hidden', 'true');
    hamburgerBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburgerBtn?.addEventListener('click', openMobileMenu);
  closeDrawerBtn?.addEventListener('click', closeMobileMenu);

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  mobileMenu?.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      closeMobileMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu?.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // ==========================================================================
  // 6. SKILLS FILTER TABS
  // ==========================================================================
  const skillTabs = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      skillTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      skillCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // ==========================================================================
  // 7. PROJECT DETAILS MODAL & DATA
  // ==========================================================================
  const projectModal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const projectDetails = {};

  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    modalBody.innerHTML = `
      <img src="${data.image}" alt="${data.title}" class="modal-header-img" loading="lazy">
      <div class="modal-meta-pills">
        <span class="tech-pill" style="background: var(--ocean-100); color: var(--ocean-700); font-weight: 700;">${data.badge}</span>
      </div>
      <h2 class="modal-title">${data.title}</h2>
      
      <div class="modal-meta-pills" style="margin-top: 0.75rem;">
        ${data.technologies.map(t => `<span class="tech-pill">${t}</span>`).join('')}
      </div>

      <h3 class="modal-section-title">Project Overview</h3>
      <p class="modal-description">${data.overview}</p>

      <h3 class="modal-section-title">Key Architectural Features</h3>
      <ul class="modal-features-list">
        ${data.highlights.map(h => `
          <li class="modal-feature-item">
            <span class="feature-check">✓</span>
            <span>${h}</span>
          </li>
        `).join('')}
      </ul>

      <h3 class="modal-section-title">My Contributions</h3>
      <p class="modal-description" style="font-weight: 600; color: var(--ocean-800);">${data.role}</p>
    `;

    projectModal?.classList.add('active');
    projectModal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal?.classList.remove('active');
    projectModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.dataset.project;
      if (projectId) openProjectModal(projectId);
    });
  });

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal?.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // ==========================================================================
  // 8. CONTACT FORM VALIDATION & TOAST
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message, isError = false) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.style.background = isError ? 'rgba(239, 68, 68, 0.95)' : '';
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  function validateField(inputEl, condition) {
    const parentGroup = inputEl.closest('.form-group');
    if (condition) {
      parentGroup?.classList.remove('has-error');
      return true;
    } else {
      parentGroup?.classList.add('has-error');
      return false;
    }
  }

  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    // Realtime input clearing on type
    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      input?.addEventListener('input', () => {
        input.closest('.form-group')?.classList.remove('has-error');
      });
    });

    const CONTACT_EMAIL = 'silvajoshnar@gmail.com';
    const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
    const formStatus = document.getElementById('form-status');

    function setFormStatus(message, type = 'info') {
      if (!formStatus) return;
      formStatus.textContent = message;
      formStatus.className = `form-status-msg is-visible is-${type}`;
    }

    function clearFormStatus() {
      if (!formStatus) return;
      formStatus.textContent = '';
      formStatus.className = 'form-status-msg';
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormStatus();

      const honeyInput = contactForm.querySelector('input[name="_honey"]');
      if (honeyInput && honeyInput.value.trim() !== '') {
        return;
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      const isNameValid = validateField(nameInput, nameVal.length >= 2);
      const isEmailValid = validateField(
        emailInput,
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)
      );
      const isSubjectValid = validateField(subjectInput, subjectVal.length >= 2);
      const isMessageValid = validateField(messageInput, messageVal.length >= 3);

      if (!(isNameValid && isEmailValid && isSubjectValid && isMessageValid)) {
        showToast('Please check the required fields before submitting.', true);
        return;
      }

      if (window.location.protocol === 'file:') {
        setFormStatus(
          'Direct email sending requires opening your live GitHub Pages site (https://silvajoshnar-gwapo.github.io/beach_portfolio/) or a local web server rather than opening index.html directly as a file.',
          'info'
        );
        showToast('Open the live GitHub Pages site to send emails directly.', true);
        return;
      }

      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>SENDING MESSAGE...</span> 🌊`;

      try {
        const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            _replyto: emailVal,
            _subject: `Portfolio Message: ${subjectVal}`,
            subject: subjectVal,
            message: messageVal,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const data = await response.json().catch(() => ({}));
        const rawMsg = typeof data.message === 'string' ? data.message : '';
        const isSuccess = response.ok && (data.success === 'true' || data.success === true);
        const needsActivation = /activat/i.test(rawMsg);

        if (isSuccess) {
          contactForm.reset();
          setFormStatus(
            'Thank you! Your message has been sent directly to silvajoshnar@gmail.com.',
            'success'
          );
          showToast('Message sent directly to silvajoshnar@gmail.com!');
        } else if (needsActivation) {
          setFormStatus(
            'One-time setup: FormSubmit just sent an activation email to silvajoshnar@gmail.com. Open Gmail and click "Activate Form" once — after that, all messages will deliver straight to your inbox.',
            'info'
          );
          showToast('Check silvajoshnar@gmail.com to activate FormSubmit once.');
        } else {
          setFormStatus(
            rawMsg || 'Unable to send your message right now. Please try again in a moment.',
            'error'
          );
          showToast('Could not send message. Please try again.', true);
        }
      } catch (err) {
        setFormStatus(
          'Network error while sending your message. Please check your internet connection and try again.',
          'error'
        );
        showToast('Network error. Please try again.', true);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }

  // ==========================================================================
  // 9. PROCEDURAL WEB AUDIO BEACH AMBIANCE SYNTHESIZER
  // ==========================================================================
  const audioBtn = document.getElementById('audio-toggle-btn');
  const iconMuted = document.querySelector('.audio-icon-muted');
  const iconPlaying = document.querySelector('.audio-icon-playing');
  let audioCtx = null;
  let isAudioPlaying = false;
  let noiseNode = null;
  let filterNode = null;
  let gainNode = null;
  let lfoNode = null;

  function initOceanSound() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();

      // Pink noise buffer generator (simulating rolling water)
      const bufferSize = audioCtx.sampleRate * 3;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      // Filter: sweeps smoothly between 220Hz and 650Hz to mimic receding and washing waves
      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(280, audioCtx.currentTime);

      // Low-Frequency Oscillator (LFO) for wave swelling cycle (~0.12 Hz = 8.3s cycle)
      lfoNode = audioCtx.createOscillator();
      lfoNode.frequency.setValueAtTime(0.12, audioCtx.currentTime);
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(220, audioCtx.currentTime);

      lfoNode.connect(filterNode.frequency);

      // Main volume gain
      gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);

      noiseNode.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      noiseNode.start();
      lfoNode.start();
    } catch (err) {
      console.warn('Web Audio API not supported or blocked:', err);
    }
  }

  audioBtn?.addEventListener('click', () => {
    if (!audioCtx) {
      initOceanSound();
    }

    if (!audioCtx) return;

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (!isAudioPlaying) {
      // Fade in gently
      gainNode?.gain.cancelScheduledValues(audioCtx.currentTime);
      gainNode?.gain.setValueAtTime(gainNode.gain.value, audioCtx.currentTime);
      gainNode?.gain.linearRampToValueAtTime(0.25, audioCtx.currentTime + 1.5);

      isAudioPlaying = true;
      audioBtn.classList.add('playing');
      iconMuted?.classList.add('hidden');
      iconPlaying?.classList.remove('hidden');
    } else {
      // Fade out gently
      gainNode?.gain.cancelScheduledValues(audioCtx.currentTime);
      gainNode?.gain.setValueAtTime(gainNode.gain.value, audioCtx.currentTime);
      gainNode?.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

      isAudioPlaying = false;
      audioBtn.classList.remove('playing');
      iconMuted?.classList.remove('hidden');
      iconPlaying?.classList.add('hidden');
    }
  });

  // ==========================================================================
  // 10. SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver not supported
    revealElements.forEach((el) => el.classList.add('revealed'));
  }
});
