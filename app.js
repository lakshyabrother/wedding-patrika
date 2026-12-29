/* ==========================================================================
   Varsha & Dheeraj — Interactive Mughal-Rajasthani Wedding Invitation
   ========================================================================== */

(() => {
  'use strict';

  // ---------------- 1. DATA EXTRACTED FROM UPLOADED INVITATION CARDS ----------------
  const WEDDING_TARGET_ISO = '2027-02-10T19:30:00+05:30';

  const EVENTS = [
    {
      title: 'Haldi Rasam',
      titleHi: 'गणेशपूजन एवं हल्दी रस्म',
      date: 'Mon, 08 Feb 2027 · 11:00 AM',
      dateHi: 'सोमवार, 08 फरवरी 2027 · प्रातः 11:00 बजे',
      place: 'MAHAVIR BHAWAN, Laxmangarh, Rajasthan 332311',
      extras: 'Ganesh Pujan 10:30 AM · Bhakti Sangeet 4:00 PM · Mahila Sangeet 7:00 PM',
      dress: 'Wear Yellow',
      swatch: '#e6b830',
      scene: 'assets/scene-haldi.jpg',
      icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`
    },
    {
      title: 'Mehendi Rasam',
      titleHi: 'मेहंदी रस्म',
      date: 'Tue, 09 Feb 2027 · 9:30 AM',
      dateHi: 'मंगलवार, 09 फरवरी 2027 · प्रातः 09:30 बजे',
      place: 'MAHAVIR BHAWAN, Laxmangarh, Rajasthan 332311',
      extras: 'Morning henna celebration amidst jasmine & folk melodies',
      dress: 'Wear Green',
      swatch: '#2d7a53',
      scene: 'assets/scene-mehendi.jpg',
      icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
    },
    {
      title: 'Sangeet Sandhya',
      titleHi: 'तिलकोत्सव एवं संगीत संध्या',
      date: 'Tue, 09 Feb 2027 · 7:00 PM',
      dateHi: 'मंगलवार, 09 फरवरी 2027 · शाम 07:00 बजे से',
      place: 'Chitrakoot Marriage Garden, Laxmangarh',
      extras: 'Tilakotsav at 3:30 PM followed by music & dance',
      dress: 'Indo-western · Purple & Pink',
      swatch: 'linear-gradient(135deg,#8b3d88,#d87aa0)',
      scene: 'assets/scene-sangeet.jpg',
      icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
    },
    {
      title: 'Bhaat & Chaak Pujan',
      titleHi: 'भात मायरा एवं चाक पुजन',
      date: 'Wed, 10 Feb 2027 · 11:15 AM',
      dateHi: 'बुधवार, 10 फरवरी 2027 · सुबह 11:15 बजे',
      place: 'MAHAVIR BHAWAN, Laxmangarh, Rajasthan 332311',
      extras: 'Bhaat Mayra 11:15 AM · Chaak Pujan 3:00 PM',
      dress: 'Traditional Festive',
      swatch: '#d47a32',
      scene: 'assets/scene-haldi.jpg',
      icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z"/></svg>`
    },
    {
      title: 'Baraat & Pheras',
      titleHi: 'पाणिग्रहण संस्कार',
      date: 'Wed, 10 Feb 2027 · Dhanu Lagna',
      dateHi: 'बुधवार, 10 फरवरी 2027 · धनु लग्न (उत्तररात्री)',
      place: 'MAHAVIR BHAWAN, Government Hospital Road, Laxmangarh, Rajasthan 332311',
      extras: 'Sacred wedding rituals under the starlit sky',
      dress: 'Festive · Red & Gold',
      swatch: 'linear-gradient(135deg,#9e2028,#b8892f)',
      scene: 'assets/scene-pheras.jpg',
      icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`
    }
  ];

  const STORY_PHOTOS = [
    {
      src: 'assets/card-1.jpg',
      title: 'The Sacred Invitation',
      caption: 'शुभ लग्न पत्रिका · Varsha & Dheeraj'
    },
    {
      src: 'assets/card-2.jpg',
      title: 'Auspicious Ceremonies',
      caption: 'मांगलिक कार्यक्रम · 8–10 February 2027'
    }
  ];

  const VENUES = {
    wedding: {
      name: 'MAHAVIR BHAWAN',
      address: 'Ward no, R29J+FGM, 20, Government Hospital Rd\nLaxmangarh, Rajasthan 332311',
      fullAddress: 'MAHAVIR BHAWAN, Ward no, R29J+FGM, 20, Government Hospital Rd, Laxmangarh, Rajasthan 332311',
      lat: 27.818712,
      lng: 75.031297,
      plusCode: '7JVQR29J+FGM',
      note: 'Wedding Ceremony — Baraat, Pheras, Haldi, Mehendi & Bhaat Mayra',
      mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=MAHAVIR+BHAWAN%2C+Ward+no%2C+R29J%2BFGM%2C+20%2C+Government+Hospital+Rd%2C+Laxmangarh%2C+Rajasthan+332311&travelmode=driving'
    },
    reception: {
      name: 'Chitrakoot Marriage Garden',
      address: 'R29M+MQF Chitrakoot Bhavan\nLaxmangarh, Rajasthan 332311',
      fullAddress: 'R29M+MQF Chitrakoot Bhavan, Laxmangarh, Rajasthan 332311',
      note: 'Grand Reception (7:30 PM onwards) & Sangeet Sandhya / Tilakotsav',
      mapUrl: 'https://maps.app.goo.gl/5qoAuVaBdLeztTwL6?g_st=iw'
    }
  };

  // ---------------- 2. INLINE / DATA-URI SVG ARTWORK (Rendered once) ----------------
  const GANESH_SVG = `
    <svg viewBox="0 0 80 80" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Crown & halo -->
      <path d="M40 9 L47 21 L33 21 Z" fill="#b8892f"/>
      <circle cx="40" cy="7.5" r="2.4" fill="#d9b45a"/>
      <path d="M31 21 L49 21" stroke="#8c651c" stroke-width="2" stroke-linecap="round"/>
      <!-- Ears -->
      <path d="M27 29 C15 26, 11 36, 18 46 C22 51, 27 46, 29 41" stroke="#b8892f" stroke-width="3.4" fill="rgba(184,137,47,0.18)" stroke-linecap="round"/>
      <path d="M53 29 C65 26, 69 36, 62 46 C58 51, 53 46, 51 41" stroke="#b8892f" stroke-width="3.4" fill="rgba(184,137,47,0.18)" stroke-linecap="round"/>
      <!-- Head & Trunk -->
      <path d="M29 29 C29 21, 51 21, 51 29 C51 37, 46 42, 43 46 C40 50, 41 59, 49 58 C53.5 57.5, 53 51.5, 48 51" stroke="#9e711f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Tilak & eyes -->
      <path d="M35.5 27.5 Q40 24 44.5 27.5 Q40 31.5 35.5 27.5 Z" fill="#0b5d4b"/>
      <circle cx="40" cy="27.5" r="1.5" fill="#f3dc9a"/>
      <circle cx="34.5" cy="34" r="1.4" fill="#0b5d4b"/>
      <circle cx="45.5" cy="34" r="1.4" fill="#0b5d4b"/>
      <!-- Lotus base -->
      <path d="M20 65 Q30 58 40 65 Q50 58 60 65 Q50 72 40 68 Q30 72 20 65 Z" fill="#b8892f"/>
      <circle cx="40" cy="72.5" r="2.2" fill="#0b5d4b"/>
    </svg>`;

  const JAALI_PATTERN_SVG = `
    <svg viewBox="0 0 180 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="jaaliTile" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M18 0 L36 18 L18 36 L0 18 Z" fill="none" stroke="#b8892f" stroke-width="1" opacity="0.45"/>
          <path d="M18 5 Q24 12 31 18 Q24 24 18 31 Q12 24 5 18 Q12 12 18 5 Z" fill="none" stroke="#0b5d4b" stroke-width="1" opacity="0.3"/>
          <circle cx="18" cy="18" r="2.2" fill="#b8892f" opacity="0.35"/>
          <circle cx="0" cy="0" r="1.4" fill="#0b5d4b" opacity="0.28"/>
          <circle cx="36" cy="0" r="1.4" fill="#0b5d4b" opacity="0.28"/>
          <circle cx="0" cy="36" r="1.4" fill="#0b5d4b" opacity="0.28"/>
          <circle cx="36" cy="36" r="1.4" fill="#0b5d4b" opacity="0.28"/>
        </pattern>
      </defs>
      <rect width="180" height="180" fill="url(#jaaliTile)"/>
    </svg>`;

  function makeFloralSvgDataUri(flipX = false, flipY = false) {
    const sx = flipX ? -1 : 1;
    const sy = flipY ? -1 : 1;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
      <g transform="translate(${flipX ? 220 : 0}, ${flipY ? 220 : 0}) scale(${sx}, ${sy})">
        <!-- Eucalyptus & emerald leaves -->
        <path d="M-8 10 Q48 22 92 66 Q44 58 -8 24 Z" fill="#0b5d4b" opacity="0.72"/>
        <path d="M10 -8 Q26 52 72 92 Q52 44 26 -8 Z" fill="#137a63" opacity="0.62"/>
        <path d="M6 26 Q62 56 128 38 Q72 80 12 46 Z" fill="#0b5d4b" opacity="0.52"/>
        <path d="M36 6 Q52 76 38 138 Q80 80 56 12 Z" fill="#1b6b56" opacity="0.5"/>
        <!-- White garden rose -->
        <g transform="translate(52, 46)">
          <circle r="30" fill="#f7f2e9" stroke="#d8a7a0" stroke-width="1"/>
          <circle r="22" fill="#fffdf8" stroke="#e4c6bf" stroke-width="1"/>
          <circle r="14" fill="#f4e6e0"/>
          <path d="M-8 0 Q0 -11 8 0 Q0 10 -8 0 Z" fill="#ffffff"/>
          <circle r="5" fill="#ebd5cb"/>
        </g>
        <!-- Dusty rose bud -->
        <g transform="translate(106, 30)">
          <circle r="16" fill="#e6bfb8"/>
          <circle r="10" fill="#f2dad5"/>
          <circle r="4.5" fill="#d8a7a0"/>
        </g>
        <!-- Jasmine clusters -->
        <g fill="#fffdf8" stroke="#dfd3bf" stroke-width="0.8">
          <g transform="translate(88, 78)">
            <circle cx="0" cy="-7" r="5"/><circle cx="6.5" cy="-2" r="5"/><circle cx="4" cy="6" r="5"/><circle cx="-4" cy="6" r="5"/><circle cx="-6.5" cy="-2" r="5"/>
            <circle cx="0" cy="0" r="2.8" fill="#dfc074" stroke="none"/>
          </g>
          <g transform="translate(34, 106)">
            <circle cx="0" cy="-6" r="4.5"/><circle cx="6" cy="-1.5" r="4.5"/><circle cx="3.5" cy="5.5" r="4.5"/><circle cx="-3.5" cy="5.5" r="4.5"/><circle cx="-6" cy="-1.5" r="4.5"/>
            <circle cx="0" cy="0" r="2.4" fill="#dfc074" stroke="none"/>
          </g>
          <g transform="translate(132, 62)">
            <circle cx="0" cy="-5" r="3.8"/><circle cx="5" cy="-1" r="3.8"/><circle cx="3" cy="4.5" r="3.8"/><circle cx="-3" cy="4.5" r="3.8"/><circle cx="-5" cy="-1" r="3.8"/>
            <circle cx="0" cy="0" r="2" fill="#dfc074" stroke="none"/>
          </g>
        </g>
      </g>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function makeLanternDataUri() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 110">
      <line x1="24" y1="0" x2="24" y2="34" stroke="#b8892f" stroke-width="1.6"/>
      <circle cx="24" cy="36" r="4" fill="none" stroke="#b8892f" stroke-width="1.6"/>
      <path d="M16 48 Q24 38 32 48 Z" fill="#b8892f"/>
      <path d="M12 49 L36 49 L33 80 Q24 88 15 80 Z" fill="#0b5d4b" stroke="#d9b45a" stroke-width="1.8"/>
      <path d="M17 53 L31 53 L29 76 Q24 81 19 76 Z" fill="#ffefc2" opacity="0.92"/>
      <path d="M24 53 L24 79 M17 65 L31 65" stroke="#b8892f" stroke-width="1" opacity="0.55"/>
      <circle cx="24" cy="65" r="4.2" fill="#fff7d6"/>
      <path d="M19 84 L29 84 L24 96 Z" fill="#b8892f"/>
      <circle cx="24" cy="99" r="2.2" fill="#dfc074"/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function injectStaticArtwork() {
    // Ganesh ji emblems
    ['lid-ganesh', 'interior-crest', 'hero-ganesh', 'scroll-ganesh', 'closing-ganesh'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = GANESH_SVG;
    });

    // Jaali lid lattice
    const jaali = document.getElementById('jaali-pattern');
    if (jaali) jaali.innerHTML = JAALI_PATTERN_SVG;

    // Corner floral sprays (pre-rendered SVG data URIs)
    const tl = makeFloralSvgDataUri(false, false);
    const tr = makeFloralSvgDataUri(true, false);
    const bl = makeFloralSvgDataUri(false, true);
    const br = makeFloralSvgDataUri(true, true);

    document.querySelectorAll('.floral-tl, .bb-1, .bf-2, .rose-tl').forEach(el => (el.style.backgroundImage = tl));
    document.querySelectorAll('.floral-tr').forEach(el => (el.style.backgroundImage = tr));
    document.querySelectorAll('.floral-bl, .bf-1').forEach(el => (el.style.backgroundImage = bl));
    document.querySelectorAll('.floral-br, .bb-2, .bb-3, .rose-br').forEach(el => (el.style.backgroundImage = br));

    // Hanging & glowing lanterns
    const lanternUri = makeLanternDataUri();
    document.querySelectorAll('.hanging-lantern, .glow-lantern').forEach(el => {
      el.style.backgroundImage = lanternUri;
    });
  }

  // ---------------- 3. PETALS & GOLD DUST PARTICLE ENGINE ----------------
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let particles = [];
  let fxRaf = null;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeFx() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFx();
  window.addEventListener('resize', resizeFx);

  function spawnBurst(originX, originY, count = 42, mode = 'mixed') {
    const colors =
      mode === 'gold'
        ? ['#f5e09e', '#d9b45a', '#b8892f']
        : ['#fffdf8', '#f5e4e1', '#d8a7a0', '#e9cf84', '#fff5d6'];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 4.2;
      const isDust = Math.random() < 0.42;
      particles.push({
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2 - Math.random() * 2,
        gravity: isDust ? 0.03 : 0.065,
        drag: 0.985,
        size: isDust ? 2 + Math.random() * 2.5 : 5 + Math.random() * 5.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        life: 1,
        decay: isDust ? 0.011 + Math.random() * 0.01 : 0.0065 + Math.random() * 0.006,
        color: colors[i % colors.length],
        isDust
      });
    }
    if (!fxRaf) fxRaf = requestAnimationFrame(tickFx);
  }

  function spawnPetalRain(count = 28) {
    const w = window.innerWidth;
    const colors = ['#fffdf8', '#f3e1dc', '#d8a7a0', '#eed695'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 1.5 + Math.random() * 2.2,
        gravity: 0.012,
        drag: 0.996,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.08,
        life: 1,
        decay: 0.0038 + Math.random() * 0.003,
        color: colors[i % colors.length],
        isDust: false
      });
    }
    if (!fxRaf) fxRaf = requestAnimationFrame(tickFx);
  }

  function tickFx() {
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter(p => p.life > 0.02);

    for (const p of particles) {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.life -= p.decay;

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;

      if (p.isDust) {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      } else {
        // Jasmine / rose petal ellipse
        fxCtx.beginPath();
        fxCtx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    if (particles.length > 0) {
      fxRaf = requestAnimationFrame(tickFx);
    } else {
      fxRaf = null;
      fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  // ---------------- 4. AUDIO FADE-IN & TOGGLE ----------------
  const bgMusic = document.getElementById('bg-music');
  const audioBtn = document.getElementById('audio-btn');
  let fadeTimer = null;

  function fadeAudioTo(targetVol, durationMs = 2400) {
    if (!bgMusic) return;
    if (fadeTimer) clearInterval(fadeTimer);
    const steps = 24;
    const interval = durationMs / steps;
    const startVol = bgMusic.volume;
    const delta = (targetVol - startVol) / steps;
    let count = 0;

    fadeTimer = setInterval(() => {
      count++;
      bgMusic.volume = Math.max(0, Math.min(1, startVol + delta * count));
      if (count >= steps) {
        clearInterval(fadeTimer);
        fadeTimer = null;
        if (targetVol === 0) bgMusic.pause();
      }
    }, interval);
  }

  function startMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          audioBtn.classList.add('playing');
          fadeAudioTo(0.55, 2800);
        })
        .catch(() => {
          audioBtn.classList.remove('playing');
        });
    }
  }

  audioBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      startMusic();
    } else {
      audioBtn.classList.remove('playing');
      fadeAudioTo(0, 600);
    }
  });

  // ---------------- 5. LANGUAGE TOGGLE ----------------
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const langModes = ['both', 'en', 'hi'];
  const langNames = { both: 'EN · हिंदी', en: 'English', hi: 'हिंदी' };
  let langIdx = 0;

  langToggle.addEventListener('click', () => {
    langIdx = (langIdx + 1) % langModes.length;
    const mode = langModes[langIdx];
    document.documentElement.setAttribute('data-lang', mode);
    langLabel.textContent = langNames[mode];
    showToast(mode === 'both' ? 'Showing English & Hindi' : mode === 'en' ? 'Showing English' : 'हिंदी में प्रदर्शित');
  });

  // ---------------- 6. PRELOADER & 3D OPENING BOX ----------------
  const openingScreen = document.getElementById('opening-screen');
  const boxTrigger = document.getElementById('box-trigger');
  const emeraldBox = document.getElementById('emerald-box');
  const loaderWrap = document.getElementById('loader-wrap');
  const tapCta = document.getElementById('tap-cta');
  const inviteMain = document.getElementById('invite-main');
  const floatingControls = document.getElementById('floating-controls');
  let isOpened = false;
  let isReady = false;

  function preloadAssets() {
    const imageUrls = [
      'assets/marble-bg.jpg',
      'assets/card-1.jpg',
      'assets/card-2.jpg',
      'assets/couple-1.jpg',
      'assets/couple-2.jpg',
      'assets/couple-3.jpg',
      'assets/scene-haldi.jpg',
      'assets/scene-mehendi.jpg',
      'assets/scene-sangeet.jpg',
      'assets/scene-pheras.jpg',
      'assets/scene-reception.jpg'
    ];

    const imgPromises = imageUrls.map(
      url =>
        new Promise(resolve => {
          const img = new Image();
          img.onload = img.onerror = resolve;
          img.src = url;
        })
    );

    const fontPromise = document.fonts ? document.fonts.ready : Promise.resolve();
    const minDelay = new Promise(r => setTimeout(r, 950));
    const maxTimeout = new Promise(r => setTimeout(r, 2600));

    Promise.race([Promise.all([Promise.all(imgPromises), fontPromise, minDelay]), maxTimeout]).then(() => {
      isReady = true;
      loaderWrap.classList.add('hidden');
      tapCta.classList.remove('hidden');
    });
  }

  function runHeroTyping() {
    const groomEl = document.getElementById('groom-name');
    const brideEl = document.getElementById('bride-name');
    const reveals = document.querySelectorAll('.hero-section .reveal-item');

    const typeInto = (el, startDelay) => {
      const text = el.getAttribute('data-text') || '';
      el.innerHTML = '';
      [...text].forEach((ch, idx) => {
        const span = document.createElement('span');
        span.className = 'typed-char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        el.appendChild(span);
        setTimeout(() => span.classList.add('shown'), startDelay + idx * 52);
      });
    };

    reveals.forEach((el, i) => {
      setTimeout(() => el.classList.add('shown'), 120 + i * 110);
    });

    typeInto(brideEl, 260);
    typeInto(groomEl, 980);
  }

  function openInvitation() {
    if (isOpened) return;
    isOpened = true;
    emeraldBox.classList.add('is-opening');

    // Burst golden dust & rose petals from box center
    const rect = boxTrigger.getBoundingClientRect();
    setTimeout(() => {
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 54, 'mixed');
      spawnPetalRain(32);
    }, 260);

    startMusic();

    setTimeout(() => {
      openingScreen.classList.add('opening-zoom');
      inviteMain.classList.add('revealed');
      inviteMain.setAttribute('aria-hidden', 'false');
      document.body.classList.remove('locked');
      floatingControls.classList.add('visible');
      runHeroTyping();
    }, 980);

    setTimeout(() => {
      openingScreen.classList.add('gone');
    }, 1850);
  }

  function replayInvitation() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    isOpened = false;
    openingScreen.classList.remove('gone', 'opening-zoom');
    emeraldBox.classList.remove('is-opening');
    inviteMain.classList.remove('revealed');
    document.body.classList.add('locked');
    floatingControls.classList.remove('visible');
    document.querySelectorAll('.hero-section .reveal-item').forEach(el => el.classList.remove('shown'));
  }

  boxTrigger.addEventListener('click', openInvitation);
  tapCta.addEventListener('click', openInvitation);
  boxTrigger.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInvitation();
    }
  });
  document.getElementById('replay-btn').addEventListener('click', replayInvitation);

  // Subtle parallax on opening scene blooms
  openingScreen.addEventListener('pointermove', e => {
    if (isOpened) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    document.querySelectorAll('.opening-florals-back .blur-bloom').forEach((b, i) => {
      b.style.transform = `translate3d(${-x * (0.4 + i * 0.15)}px, ${-y * (0.4 + i * 0.15)}px, 0)`;
    });
    document.querySelectorAll('.opening-florals-front .blur-bloom').forEach((b, i) => {
      b.style.transform = `translate3d(${x * (0.7 + i * 0.2)}px, ${y * (0.7 + i * 0.2)}px, 0)`;
    });
  });

  // ---------------- 7. SAVE THE DATE — PULL TO REVEAL SCROLL ----------------
  const scrollWidget = document.getElementById('scroll-widget');
  const scrollViewport = document.getElementById('scroll-viewport');
  const scrollRollerWrap = document.getElementById('scroll-roller-wrap');
  const tasselHandle = document.getElementById('tassel-handle');
  let scrollUnrolled = false;
  let dragging = false;
  let dragStartY = 0;
  let ignoreNextWidgetClick = false;

  function revealScroll(unroll = true) {
    scrollUnrolled = unroll;
    scrollWidget.classList.remove('dragging');
    scrollViewport.style.maxHeight = '';
    if (unroll) {
      scrollWidget.classList.add('unrolled');
      const rect = scrollWidget.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + 140, 48, 'gold');
      spawnPetalRain(18);
    } else {
      scrollWidget.classList.remove('unrolled');
    }
  }

  function startScrollDrag(e) {
    dragging = true;
    dragStartY = e.clientY;
    scrollWidget.classList.add('dragging');
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {
      // Some mobile browsers throw if pointer capture is unavailable
    }
  }

  function moveScrollDrag(e) {
    if (!dragging) return;
    const dy = Math.max(0, e.clientY - dragStartY);
    if (!scrollUnrolled) {
      scrollViewport.style.maxHeight = `${Math.min(520, 54 + dy * 1.65)}px`;
    }
  }

  function endScrollDrag(e) {
    if (!dragging) return;
    const dy = e.clientY - dragStartY;
    dragging = false;
    scrollWidget.classList.remove('dragging');
    try {
      if (e.currentTarget.hasPointerCapture && e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch (_) {
      // Ignore release errors
    }
    ignoreNextWidgetClick = true;
    setTimeout(() => { ignoreNextWidgetClick = false; }, 350);
    if (dy > 48) {
      revealScroll(true);
    } else if (Math.abs(dy) < 16) {
      // Simple tap toggles open/close
      revealScroll(!scrollUnrolled);
    } else if (!scrollUnrolled) {
      scrollViewport.style.maxHeight = '';
    }
  }

  function cancelScrollDrag() {
    if (!dragging) return;
    dragging = false;
    scrollWidget.classList.remove('dragging');
    if (!scrollUnrolled) {
      scrollViewport.style.maxHeight = '';
    }
  }

  // Allow dragging or tapping anywhere on the bottom rod & tassel area
  [scrollRollerWrap, tasselHandle].forEach(el => {
    el.addEventListener('pointerdown', e => {
      e.stopPropagation();
      startScrollDrag(e);
    });
    el.addEventListener('pointermove', moveScrollDrag);
    el.addEventListener('pointerup', endScrollDrag);
    el.addEventListener('pointercancel', cancelScrollDrag);
  });

  // Fallback click on the scroll widget itself so tapping anywhere on the card/under it toggles it
  scrollWidget.addEventListener('click', e => {
    if (ignoreNextWidgetClick) return;
    if (e.target.closest('button, a')) return;
    revealScroll(!scrollUnrolled);
  });

  tasselHandle.addEventListener('click', e => {
    if (ignoreNextWidgetClick) return;
    e.stopPropagation();
    revealScroll(!scrollUnrolled);
  });

  // Live countdown timer
  function updateCountdown() {
    const target = new Date(WEDDING_TARGET_ISO).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const min = Math.floor((diff % 3600000) / 60000);
    const sec = Math.floor((diff % 60000) / 1000);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hrs').textContent = String(hrs).padStart(2, '0');
    document.getElementById('cd-min').textContent = String(min).padStart(2, '0');
    document.getElementById('cd-sec').textContent = String(sec).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Add to Calendar (.ics download)
  document.getElementById('calendar-btn').addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Varsha and Dheeraj Wedding//EN',
      'BEGIN:VEVENT',
      'UID:varsha-dheeraj-2027@wedding',
      'DTSTAMP:20261220T093000Z',
      'DTSTART:20270210T140000Z',
      'DTEND:20270210T220000Z',
      'SUMMARY:Varsha & Dheeraj Wedding Ceremony & Reception',
      'LOCATION:MAHAVIR BHAWAN, Ward no, R29J+FGM, 20, Government Hospital Rd, Laxmangarh, Rajasthan 332311',
      'GEO:27.818712;75.031297',
      'DESCRIPTION:Reception from 7:30 PM at Chitrakoot Marriage Garden, Laxmangarh. Pheras at Dhanu Lagna (Uttararatri) at MAHAVIR BHAWAN.',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Varsha_and_Dheeraj_Wedding.ics';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Calendar invite downloaded!');
  });

  // ---------------- 8. REUSABLE 3D SWIPEABLE ARCH CAROUSEL ----------------
  function create3DCarousel({ stageId, dotsId, prevId, nextId, items, renderCard, onCardClick }) {
    const stage = document.getElementById(stageId);
    const dotsWrap = document.getElementById(dotsId);
    let active = 0;
    const total = items.length;
    const cards = [];
    const dots = [];

    items.forEach((item, i) => {
      const card = document.createElement('article');
      card.className = 'arch-card';
      card.innerHTML = renderCard(item, i);
      card.addEventListener('click', () => {
        if (i === active && onCardClick) {
          onCardClick(item, i);
        } else {
          goTo(i);
        }
      });
      stage.appendChild(card);
      cards.push(card);

      const dot = document.createElement('button');
      dot.className = 'c-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to card ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    function layout() {
      cards.forEach((card, i) => {
        let offset = i - active;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        card.classList.remove('is-center', 'is-prev', 'is-next', 'is-hidden');

        if (offset === 0) {
          card.classList.add('is-center');
          card.style.transform = 'translate3d(0, 0, 40px) scale(1) rotateY(0deg)';
          card.style.opacity = '1';
          card.style.zIndex = '5';
        } else if (offset === -1) {
          card.classList.add('is-prev');
          card.style.transform = 'translate3d(-66%, 10px, -90px) scale(0.8) rotateY(22deg)';
          card.style.opacity = '0.68';
          card.style.zIndex = '3';
        } else if (offset === 1) {
          card.classList.add('is-next');
          card.style.transform = 'translate3d(66%, 10px, -90px) scale(0.8) rotateY(-22deg)';
          card.style.opacity = '0.68';
          card.style.zIndex = '3';
        } else {
          card.classList.add('is-hidden');
          card.style.transform = `translate3d(${offset < 0 ? -110 : 110}%, 20px, -180px) scale(0.65)`;
          card.style.opacity = '0';
          card.style.zIndex = '1';
        }
      });

      dots.forEach((d, i) => d.classList.toggle('active', i === active));
    }

    function goTo(index) {
      active = (index + total) % total;
      layout();
    }

    document.getElementById(prevId).addEventListener('click', () => goTo(active - 1));
    document.getElementById(nextId).addEventListener('click', () => goTo(active + 1));

    // Touch / mouse swipe support (one card per swipe)
    let startX = 0;
    let pointerDown = false;
    stage.addEventListener('pointerdown', e => {
      startX = e.clientX;
      pointerDown = true;
    });
    stage.addEventListener('pointerup', e => {
      if (!pointerDown) return;
      pointerDown = false;
      const dx = e.clientX - startX;
      if (dx < -40) goTo(active + 1);
      else if (dx > 40) goTo(active - 1);
    });
    stage.addEventListener('pointercancel', () => {
      pointerDown = false;
    });

    layout();
    return { goTo, next: () => goTo(active + 1), prev: () => goTo(active - 1) };
  }

  // Events Carousel
  const eventsCarousel = create3DCarousel({
    stageId: 'events-stage',
    dotsId: 'events-dots',
    prevId: 'events-prev',
    nextId: 'events-next',
    items: EVENTS,
    renderCard: ev => `
      <div class="card-scene">
        <img src="${ev.scene}" alt="" loading="lazy" />
        <div class="card-scene-fade"></div>
        <div class="card-icon-badge" aria-hidden="true">${ev.icon}</div>
      </div>
      <div class="card-body">
        <div>
          <h3 class="card-title">${ev.title}</h3>
          <p class="card-title-hi hi-only">${ev.titleHi}</p>
        </div>
        <div>
          <p class="card-datetime">
            <span class="en-only">${ev.date}</span>
            <span class="hi-only">${ev.dateHi}</span>
          </p>
          <p class="card-place">${ev.place}</p>
        </div>
        <p class="card-extras">${ev.extras}</p>
        <div class="dress-chip">
          <span class="swatch" style="background:${ev.swatch}"></span>
          <span>${ev.dress}</span>
        </div>
      </div>
    `
  });

  // Our Story / Keepsake Photos Carousel
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCap.textContent = caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  document.getElementById('lightbox-close').addEventListener('click', () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  });
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });

  // Wire Couple Portrait Gallery frames to the fullscreen lightbox
  document.querySelectorAll('.couple-frame[data-lightbox-src]').forEach(frame => {
    const triggerLightbox = () => {
      const src = frame.getAttribute('data-lightbox-src');
      const caption = frame.getAttribute('data-lightbox-caption') || '';
      if (src) openLightbox(src, caption);
    };
    frame.addEventListener('click', triggerLightbox);
    frame.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerLightbox();
      }
    });
  });

  const storyCarousel = create3DCarousel({
    stageId: 'story-stage',
    dotsId: 'story-dots',
    prevId: 'story-prev',
    nextId: 'story-next',
    items: STORY_PHOTOS,
    renderCard: p => `
      <div class="story-photo-wrap">
        <img src="${p.src}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="story-caption">
        <strong>${p.title}</strong>
        <span>${p.caption}</span>
      </div>
    `,
    onCardClick: p => openLightbox(p.src, `${p.title} — ${p.caption}`)
  });
  // Make story cards use dedicated story class
  document.querySelectorAll('#story-stage .arch-card').forEach(el => el.classList.add('story-card'));

  // ---------------- 9. VENUE SWITCHER & COPY ADDRESS ----------------
  let activeVenueKey = 'wedding';
  const venueTabs = document.querySelectorAll('.venue-tab');
  const venueNameEl = document.getElementById('venue-name');
  const venueAddressEl = document.getElementById('venue-address');
  const venueNoteEl = document.getElementById('venue-note');
  const mapLink = document.getElementById('map-link');
  const directionsBtn = document.getElementById('directions-btn');
  const routeTrace = document.getElementById('route-trace');

  venueTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-venue');
      activeVenueKey = key;
      const v = VENUES[key];
      venueTabs.forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      venueNameEl.textContent = v.name;
      venueAddressEl.innerHTML = v.address.replace(/\n/g, '<br />');
      venueNoteEl.textContent = v.note;
      mapLink.href = v.mapUrl;
      directionsBtn.href = v.mapUrl;
      if (v.lat && v.lng) {
        mapLink.setAttribute('data-lat', String(v.lat));
        mapLink.setAttribute('data-lng', String(v.lng));
      } else {
        mapLink.removeAttribute('data-lat');
        mapLink.removeAttribute('data-lng');
      }

      // Re-trace route line smoothly
      routeTrace.style.transition = 'none';
      routeTrace.style.strokeDashoffset = '260';
      requestAnimationFrame(() => {
        routeTrace.style.transition = '';
        routeTrace.style.strokeDashoffset = '0';
      });
    });
  });

  document.getElementById('copy-address-btn').addEventListener('click', () => {
    const v = VENUES[activeVenueKey];
    const text = v.fullAddress || `${v.name}, ${v.address.replace(/\n/g, ', ')}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('Address copied to clipboard!'));
    } else {
      showToast(text);
    }
  });

  // ---------------- 10. TOAST HELPER ----------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // ---------------- 11. SCROLL REVEALS & PARALLAX / LANTERN SWING ----------------
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.blur-reveal').forEach(el => observer.observe(el));

  let scrollTicking = false;
  let lastScrollY = window.scrollY;
  const florals = document.querySelectorAll('.floral-spray');
  const lanterns = document.querySelectorAll('.hanging-lantern');

  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = Math.max(-18, Math.min(18, (y - lastScrollY) * 0.45));
        lastScrollY = y;

        florals.forEach(el => {
          const factor = parseFloat(el.getAttribute('data-parallax') || '0');
          el.style.setProperty('--py', `${Math.max(-28, Math.min(28, y * factor * 0.4))}px`);
        });

        lanterns.forEach(el => {
          const s = parseFloat(el.getAttribute('data-swing') || '1');
          el.style.setProperty('--scroll-swing', `${(delta * s).toFixed(2)}deg`);
        });

        setTimeout(() => {
          lanterns.forEach(el => el.style.setProperty('--scroll-swing', '0deg'));
        }, 260);

        scrollTicking = false;
      });
    },
    { passive: true }
  );

  // ---------------- 12. INIT ----------------
  injectStaticArtwork();
  preloadAssets();

  // Programmatic hook for deterministic MP4 capture & verification
  window.__INVITE_API__ = {
    isReady: () => isReady,
    openInvitation,
    revealScroll,
    eventsCarousel,
    storyCarousel,
    setLang: mode => {
      document.documentElement.setAttribute('data-lang', mode);
      langLabel.textContent = langNames[mode] || 'EN · हिंदी';
    }
  };
})();
