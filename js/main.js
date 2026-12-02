/**
 * ==========================================================================
 * CHRISTOPHER ALEXANDER KHOW — PORTFOLIO ENGINE (V3 PRO)
 * Preloader Scramble • Vanta.js 3D • Floating Glass Nav • Lenis • GSAP
 * ==========================================================================
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'cak-theme';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenisInstance = null;
  let vantaEffect = null;

  /* ------------------------------------------------------------------------
     KONFIGURASI SEMUA FOLDER GALERI (SERTIFIKAT, FOTO, IOT, PROYEK, BSG, BISNIS)
     ------------------------------------------------------------------------ */
  const GALLERY_FOLDERS = {
    sertifikat: {
      eyebrow: 'ARSIP SERTIFIKAT',
      title: 'Sertifikat',
      items: [
        {
          src: 'assets/sertifikat/sertifikat-komdigi-ethical-hacker.jpg',
          title: 'Ethical Hacker For Dummies — Komdigi DTS 2026',
          caption: 'Sertifikat Pelatihan Micro Skill — Pusat Pengembangan Literasi Digital Komdigi',
        },
        {
          src: 'assets/sertifikat/sertifikat-komdigi-crm-umkm.jpg',
          title: 'Strategi CRM untuk UMKM — Komdigi DTS 2026',
          caption: 'Sertifikat Pelatihan Micro Skill — Digital Talent Scholarship Komdigi',
        },
        {
          src: 'assets/sertifikat/sertifikat-cybersecurity-pretest.png',
          title: 'IT Specialist: Cybersecurity Pre Test (87%)',
          caption: 'Hasil Evaluasi Sertifikasi Keamanan Siber — Skor 87%',
        },
        {
          src: 'assets/sertifikat/sertifikat-canva-graphic-design.jpg',
          title: 'Graphic Design Essentials — Canva Design School',
          caption: 'Certificate of Completion (Credential ID: b7d687)',
        },
        {
          src: 'assets/sertifikat/sertifikat-juara2-pes2026.jpg',
          title: 'Juara 2 Turnamen PES 2026 — PLAYERS.MDO',
          caption: 'Sertifikat Penghargaan Kompetisi E-Sports PES 2026',
        },
      ],
    },
    'foto-saya': {
      eyebrow: 'KOLEKSI PERSONAL',
      title: 'Foto Saya',
      items: [
        {
          src: 'assets/foto-saya/foto-1.jpg',
          title: 'Christopher Alexander Khow',
          caption: 'Golden Hour — Indonesia, Sulawesi Utara, Manado',
        },
        {
          src: 'assets/foto-saya/foto-2.jpg',
          title: 'Potret Outdoor',
          caption: 'Personal Branding — Manado',
        },
        {
          src: 'assets/foto-saya/foto-3.jpg',
          title: 'Monochrome Editorial',
          caption: 'Potret Hitam Putih — Home Cover',
        },
        {
          src: 'assets/foto-saya/WhatsApp Image 2026-12-02 at 22.27.45 (2).jpeg',
          title: 'Dokumentasi Aktivitas',
          caption: 'Momen Personal — Manado',
        },
        {
          src: 'assets/foto-saya/WhatsApp Image 2026-12-02 at 22.27.46.jpeg',
          title: 'Dokumentasi Keseharian',
          caption: 'Momen Personal — Manado',
        },
      ],
    },
    iot: {
      eyebrow: 'HASIL KARYA / INTERNET OF THINGS',
      title: 'Proyek IoT',
      items: [
        {
          src: 'assets/iot/WhatsApp Image 2026-12-02 at 22.28.19.jpeg',
          title: 'Perakitan Hardware Solid State Relay (SSR-40 DA)',
          caption: 'Pengujian modul relay AC/DC, power supply lab, dan pemrograman mikrokontroler IoT',
        },
        {
          src: 'assets/iot/iot-players-mdo-dashboard.jpg',
          title: 'Kendali Relay Daya TV IoT — PLAYERS.MDO',
          caption: 'Integrasi kontrol 6 meja PS4 dan pemutus daya TV otomatis berbasis web real-time',
        },
      ],
    },
    'project-saya': {
      eyebrow: 'HASIL KARYA / FULL-STACK WEB',
      title: 'Proyek Full-Stack Web',
      items: [
        {
          src: 'assets/project-saya/project-players-mdo-dashboard.jpg',
          title: 'Dashboard Kontrol Meja & Billing PLAYERS.MDO',
          caption: 'Aplikasi web manajemen rental PS4: Kontrol Meja, Kasir, Turnamen & Relay IoT',
        },
        {
          src: 'assets/project-saya/WhatsApp Image 2026-12-02 at 22.27.31.jpeg',
          title: 'Modul Tarif & Promo — PLAYERS.MDO',
          caption: 'Pengelolaan paket sewa (1 Jam, 2 Jam, 3 Jam, 10 Jam) terintegrasi sistem billing',
        },
        {
          src: 'assets/project-saya/WhatsApp Image 2026-12-02 at 22.27.44.jpeg',
          title: 'Desain Responsif Mobile & Real-Time Socket.IO',
          caption: 'Pengujian tampilan responsif HP dan sinkronisasi status meja secara live via Socket.IO',
        },
        {
          src: 'assets/project-saya/project-todolist.jpg',
          title: 'Aplikasi Web To-Do List (Multi-Theme)',
          caption: 'Aplikasi manajemen tugas interaktif dengan 3 pilihan tema (HTML, CSS & Vanilla JS)',
        },
      ],
    },
    'bank-bsg': {
      eyebrow: 'PENGALAMAN PERBANKAN',
      title: 'Magang Bank BSG',
      items: [
        {
          src: 'assets/bankBSG/WhatsApp Image 2026-12-02 at 22.28.20.jpeg',
          title: 'Magang Bank BSG — Divisi Sistem Informasi (1)',
          caption: 'Dokumentasi kegiatan magang di Bank SulutGo',
        },
        {
          src: 'assets/bankBSG/WhatsApp Image 2026-12-02 at 22.28.20 (1).jpeg',
          title: 'Magang Bank BSG — Divisi Sistem Informasi (2)',
          caption: 'Dokumentasi lingkungan kerja perbankan Bank SulutGo',
        },
        {
          src: 'assets/bankBSG/WhatsApp Image 2026-12-02 at 22.28.20 (2).jpeg',
          title: 'Magang Bank BSG — Divisi Sistem Informasi (3)',
          caption: 'Aktivitas operasional & sistem informasi perbankan',
        },
        {
          src: 'assets/bankBSG/WhatsApp Image 2026-12-02 at 22.28.21.jpeg',
          title: 'Magang Bank BSG — Divisi Sistem Informasi (4)',
          caption: 'Kolaborasi tim Divisi Sistem Informasi Bank BSG',
        },
        {
          src: 'assets/bankBSG/WhatsApp Image 2026-12-02 at 22.28.21 (1).jpeg',
          title: 'Magang Bank BSG — Divisi Sistem Informasi (5)',
          caption: 'Dokumentasi proyek & dukungan teknis perbankan',
        },
        {
          src: 'assets/bankBSG/WhatsApp Image 2026-12-02 at 22.28.22.jpeg',
          title: 'Magang Bank BSG — Divisi Sistem Informasi (6)',
          caption: 'Momen kebersamaan selama program magang Bank BSG',
        },
        {
          src: 'assets/bankBSG/WhatsApp Image 2026-12-02 at 22.28.22 (1).jpeg',
          title: 'Magang Bank BSG — Divisi Sistem Informasi (7)',
          caption: 'Dokumentasi penutup magang Bank BSG (Bank SulutGo)',
        },
      ],
    },
    'bisnis-rental': {
      eyebrow: 'USAHA MANDIRI',
      title: 'Rental PS PLAYERS.MDO',
      items: [
        {
          src: 'assets/bisnis-rental/WhatsApp Image 2026-12-02 at 22.27.44 (1).jpeg',
          title: 'PLAYERS.MDO — Dokumentasi Usaha (1)',
          caption: 'Ruang dan setup unit PlayStation PLAYERS.MDO Manado',
        },
        {
          src: 'assets/bisnis-rental/WhatsApp Image 2026-12-02 at 22.27.44 (2).jpeg',
          title: 'PLAYERS.MDO — Dokumentasi Usaha (2)',
          caption: 'Operasional harian dan kenyamanan pelanggan',
        },
        {
          src: 'assets/bisnis-rental/WhatsApp Image 2026-12-02 at 22.27.45.jpeg',
          title: 'PLAYERS.MDO — Dokumentasi Usaha (3)',
          caption: 'Suasana bermain di Rental PS PLAYERS.MDO',
        },
        {
          src: 'assets/bisnis-rental/WhatsApp Image 2026-12-02 at 22.27.45 (1).jpeg',
          title: 'PLAYERS.MDO — Dokumentasi Usaha (4)',
          caption: 'Pengelolaan perangkat konsol & layanan pelanggan',
        },
        {
          src: 'assets/bisnis-rental/WhatsApp Image 2026-12-02 at 22.27.46 (1).jpeg',
          title: 'PLAYERS.MDO — Dokumentasi Usaha (5)',
          caption: 'Aktivitas dan komunitas gamer PLAYERS.MDO',
        },
        {
          src: 'assets/bisnis-rental/WhatsApp Image 2026-12-02 at 22.27.47.jpeg',
          title: 'PLAYERS.MDO — Dokumentasi Usaha (6)',
          caption: 'Tampilan area rental & kualitas fasilitas unit',
        },
        {
          src: 'assets/bisnis-rental/WhatsApp Image 2026-12-02 at 22.27.47 (1).jpeg',
          title: 'PLAYERS.MDO — Dokumentasi Usaha (7)',
          caption: 'Dokumentasi operasional usaha mandiri di Manado',
        },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     1. INISIALISASI IKON LUCIDE
     ------------------------------------------------------------------------ */
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
     2. VANTA.JS 3D ANIMATED BACKGROUND (SINKRON DARK <-> LIGHT MODE)
     ------------------------------------------------------------------------ */
  function getVantaColors(theme) {
    if (theme === 'light') {
      return {
        color: 0xec4899,
        backgroundColor: 0xffffff,
      };
    }
    return {
      color: 0x2563eb,
      backgroundColor: 0x09090b,
    };
  }

  function initVantaBackground(theme) {
    const container = document.getElementById('vanta-bg');
    if (!container || prefersReducedMotion || !window.VANTA || !window.VANTA.NET) {
      return;
    }

    try {
      const isMobile = window.innerWidth < 768;
      const palette = getVantaColors(theme);

      vantaEffect = window.VANTA.NET({
        el: container,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: palette.color,
        backgroundColor: palette.backgroundColor,
        points: isMobile ? 7.0 : 10.0,
        maxDistance: isMobile ? 19.0 : 22.0,
        spacing: isMobile ? 21.0 : 18.0,
        showDots: true,
      });
    } catch (e) {
      // Fallback mulus jika WebGL tidak tersedia di perangkat
    }
  }

  function updateVantaTheme(theme) {
    if (!vantaEffect || typeof vantaEffect.setOptions !== 'function') return;
    try {
      vantaEffect.setOptions(getVantaColors(theme));
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     3. DARK / LIGHT MODE TOGGLE (LOCALSTORAGE, DEFAULT DARK)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const isLight = theme === 'light';
    const root = document.documentElement;
    root.setAttribute('data-theme', isLight ? 'light' : 'dark');
    root.classList.toggle('dark', !isLight);

    const metaTheme = document.getElementById('theme-color-meta');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#FFFFFF' : '#09090B');
    }

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isLight));
      toggleBtn.setAttribute(
        'title',
        isLight ? 'Beralih ke Dark Mode' : 'Beralih ke Light Mode'
      );
    }

    updateVantaTheme(isLight ? 'light' : 'dark');
  }

  function initThemeToggle() {
    let currentTheme = 'dark';
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        currentTheme = saved;
      }
    } catch (e) {
      currentTheme = 'dark';
    }

    applyTheme(currentTheme);
    initVantaBackground(currentTheme);

    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light'
        : 'dark';
      const next = active === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     4. PRELOADER SCRAMBLE ("FONT ACAK TAPI RAPI") + CURTAIN REVEAL
     ------------------------------------------------------------------------ */
  function runPreloader(onComplete) {
    const overlay = document.getElementById('site-preloader');
    const barEl = document.getElementById('preloader-bar');
    const percentEl = document.getElementById('preloader-percent');
    const scrambleTargets = document.querySelectorAll('[data-scramble]');

    if (!overlay || prefersReducedMotion) {
      if (overlay) overlay.remove();
      document.body.classList.remove('is-loading');
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#*';
    const durationMs = 6000;
    const startTime = performance.now();
    let finished = false;

    const targetsData = Array.from(scrambleTargets).map((el, idx) => ({
      el,
      finalText: el.getAttribute('data-scramble') || el.textContent.trim(),
      offset: idx * 0.1,
    }));

    function finishPreloader() {
      if (finished) return;
      finished = true;

      targetsData.forEach(({ el, finalText }) => {
        el.textContent = finalText;
      });
      if (barEl) barEl.style.width = '100%';
      if (percentEl) percentEl.textContent = '100%';

      if (window.gsap) {
        const tl = window.gsap.timeline({
          onComplete: () => {
            overlay.remove();
            document.body.classList.remove('is-loading');
            if (typeof onComplete === 'function') onComplete();
          },
        });

        tl.to('.preloader-content', {
          y: -24,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.in',
        }).to(
          overlay,
          {
            yPercent: -100,
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '-=0.18'
        );
      } else {
        overlay.style.opacity = '0';
        setTimeout(() => {
          overlay.remove();
          document.body.classList.remove('is-loading');
          if (typeof onComplete === 'function') onComplete();
        }, 300);
      }
    }

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2.4);
      const pct = Math.round(eased * 100);

      if (barEl) barEl.style.width = `${pct}%`;
      if (percentEl) percentEl.textContent = String(pct).padStart(2, '0') + '%';

      targetsData.forEach(({ el, finalText, offset }) => {
        const localProgress = Math.max(0, Math.min(1, (progress - offset) / (0.88 - offset)));
        const revealedCount = Math.floor(localProgress * finalText.length);
        let output = '';

        for (let i = 0; i < finalText.length; i++) {
          if (finalText[i] === ' ') {
            output += ' ';
          } else if (i < revealedCount) {
            output += finalText[i];
          } else {
            output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }
        el.textContent = output;
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(finishPreloader, 180);
      }
    }

    requestAnimationFrame(step);

    // Fail-safe agar halaman tidak pernah macet di preloader
    setTimeout(finishPreloader, 7600);
  }

  /* ------------------------------------------------------------------------
     4B. KARTU BIO INTERAKTIF "ABOUT ME" DI DALAM POSTER
     - Kursor mouse masuk -> otomatis terbuka & membesar (termasuk di simulasi HP)
     - Kursor mouse keluar -> otomatis tertutup kembali
     - Klik / Tap (HP & Laptop) -> toggle terbuka <-> mengecil kembali
     ------------------------------------------------------------------------ */
  function initHeroBioCard() {
    const bioCard = document.getElementById('hero-bio-card');
    const bioLabel = document.getElementById('hero-bio-label');
    if (!bioCard) return;

    let userClosedOnHover = false;

    function setExpanded(open) {
      bioCard.classList.toggle('is-expanded', open);
      bioCard.setAttribute('aria-expanded', String(open));
      if (bioLabel) {
        bioLabel.textContent = open ? 'Tutup' : 'Detail';
      }
      if (!open) {
        bioCard.blur();
      }
    }

    // Otomatis terbuka & tertutup saat kursor mouse masuk/keluar (Desktop & Preview HP)
    bioCard.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !userClosedOnHover) {
        setExpanded(true);
      }
    });

    bioCard.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        userClosedOnHover = false;
        setExpanded(false);
      }
    });

    // Klik / Tap: kalau sedang terbuka langsung mengecil kembali, kalau tertutup langsung terbuka
    bioCard.addEventListener('click', (e) => {
      e.stopPropagation();
      const currentlyOpen = bioCard.classList.contains('is-expanded');
      if (currentlyOpen) {
        userClosedOnHover = true;
        setExpanded(false);
      } else {
        userClosedOnHover = false;
        setExpanded(true);
      }
    });

    bioCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const currentlyOpen = bioCard.classList.contains('is-expanded');
        setExpanded(!currentlyOpen);
      }
    });

    document.addEventListener('click', (e) => {
      if (!bioCard.contains(e.target)) {
        userClosedOnHover = false;
        setExpanded(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4C. FITUR RAHASIA DI BAGIAN EDUCATION (assets/putrisatikens/)
     Cara membuka:
     1) Drag & gabungkan SMP + SD atau SMP + SMA (desktop), ATAU
     2) Klik/Tap berurutan (SD -> SMP, SMP -> SD, SMP -> SMA, atau SMA -> SMP)
     ------------------------------------------------------------------------ */
  const SECRET_MEMORY_PHOTOS = [
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.10.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.11.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.12.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.12 (1).jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.13.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.13 (1).jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.13 (2).jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.14.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.14 (1).jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.15.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.15 (1).jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.16.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.16 (1).jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.16 (2).jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.17.jpeg',
    'assets/putrisatikens/WhatsApp Image 2026-12-03 at 00.01.17 (1).jpeg',
  ];

  const SECRET_MEMORY_FALLBACK_TEXT = [
    'Hai Put, maaf tiba-tiba chat. Dulu terpikir aku sombong sekali, karena kupikir kalau orang yang tidak pernah move on itu orang-orang bodoh.',
    'Namun sekarang, ya, aku menelan ludahku sendiri, setelah aku tahu kalau memang betul ada orang yang tidak akan pernah lupa pada orang yang dia anggap istimewa.',
    'Terasa sekarang, menutup hati untuk perasaan-perasaan yang tiba-tiba datang tanpa alasan jelas itu memang yang terbaik.',
    'Aku rasa setelah ini, menutup hati rapat-rapat dari perasaan-perasaan sialan itu, memang pilihan terbaik.',
    'Setelah ini, memilih sendiri dan membalut luka serta memungut serpihan perasaan yang kau pecahkan, sepertinya adalah pilihan terbaik.',
    'Kepergianmu membuatku berpikir bahwa, setelah ini tak akan ada lagi yang namanya cinta, persetan dengan hati yang baru, persetan dengan menyembuhkan hati dan membukanya untuk yang lain, persetan.',
    'Aku tak menginginkan hal itu lagi,',
    'Aku tak menginginkan hati yang lain.',
    'Bahkan aku tak yakin, bisa menyembuhkan luka dan mengumpulkan kembali kepingan-kepingan yang berantakan ini.',
    'Meskipun aku masih bisa tetap merindumu setiap malam seperti lewat sisa serpihan perasaan yang kau pecahkan.',
    'Namun, aku tak tahu, merindumu dengan cara seperti itu akankah bisa membuat lukaku sembuh atau hanya akan mengirisnya lebih dalam lagi.',
    'Dan kau mungkin sudah tahu, bahwa aku tak ingin luka ini sembuh.',
    'Jadi kau tetap melanjutkan hari-harimu, dengan bahagia, bersama dia, yang aku harap bisa membuatmu terus tersenyum, yang mungkin tak bisa aku lakukan.',
    'Dan aku akan tetap di sini, mengumpulkan kepingan-kepingan yang kau pecahkan, merindumu dan menyayangimu sepenuh dan setulus yang bisa kulakukan lewat setiap kepingan yang tersisa.',
    'Karena sungguh, tak peduli hatimu telah pergi dan hatiku telah berserakan, aku tetap tak menginginkan hati yang lain, dan aku juga tak ingin mencari hati yang baru, sungguh.',
    'Maka biarkan saja seperti biasanya, kau tetap menjalani harimu di sana dengan penuh senyum, senyum yang dulu begitu membuatku jatuh hati, hingga sekarang.',
    'Dan aku tetap mencintaimu dari sudut kamarku, tetap mengira seolah-olah kau masih akan membalasnya, dan akan tetap merindumu di setiap malam-malamku, dengan tetap yakin seolah-olah kau juga masih merindukan hal yang sama.',
    'Aku juga akan tetap menceritakan kepada siapa pun tentang betapa beruntungnya memilikimu, dengan tetap percaya seolah-olah kau masih denganku dan tak pernah pergi lalu memecahkan hatiku.',
    'Aku tak akan mengucapkan selamat tinggal, karena memang tak ada yang akan pergi. Tak ada yang berubah. Aku masih bisa terus menyayangimu sepenuh dan setulus seperti biasanya.',
    'Meskipun dari kejauhan sini, dan sendirian..',
    'Aku juga masih bisa merasakan senyummu, meskipun bukan lagi karenaku.',
    'Tapi peduli apa tentang siapa.',
    'Untukmu, semoga kau bahagia,',
    'Karena sekarang bertambah lagi seseorang yang menyayangimu selain aku, harusnya kau bahagia, penantianmu segera berakhir.',
    'Dan jangan buang-buang lagi air matamu, karena kau, PUTRI.',
    'Dan memang sudah seharusnya, aku hanya bisa melihat PUTRI dari kejauhan.',
  ];

  function initSecretEducationEasterEgg() {
    const lockCard = document.getElementById('secret-lock-card');
    const pinForm = document.getElementById('secret-pin-form');
    const pinInput = document.getElementById('secret-pin-input');
    const pinError = document.getElementById('secret-pin-error');
    const panel = document.getElementById('secret-memory-panel');
    const photoImg = document.getElementById('secret-photo-img');
    const photoStage = document.getElementById('secret-photo-stage');
    const counterEl = document.getElementById('secret-photo-counter');
    const prevBtn = document.getElementById('secret-photo-prev');
    const nextBtn = document.getElementById('secret-photo-next');
    const closeBtn = document.getElementById('secret-panel-close');
    const letterBody = document.getElementById('secret-letter-body');
    const eduCards = document.querySelectorAll('[data-edu-key]');

    if (!panel || !photoImg || !letterBody || !eduCards.length) return;

    const SECRET_PIN = '091217';
    let photoIdx = 0;
    let letterLoaded = false;
    let armedKey = null;
    let armedTimer = null;
    let draggedKey = null;
    let touchStartX = 0;

    function isValidPair(a, b) {
      if (!a || !b || a === b) return false;
      const pair = [a, b].sort().join('+');
      // Mendukung penggabungan SD+SMP atau SMP+SMA
      return pair === 'sd+smp' || pair === 'sma+smp';
    }

    function renderLetterLines(lines) {
      letterBody.textContent = '';
      lines.forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed) return;
        const p = document.createElement('p');
        p.textContent = trimmed;
        letterBody.appendChild(p);
      });
    }

    function loadSecretLetter() {
      if (letterLoaded) return;
      letterLoaded = true;
      renderLetterLines(SECRET_MEMORY_FALLBACK_TEXT);

      // Jika dibuka lewat HTTP/HTTPS, otomatis muat versi terbaru pesan.txt
      if (window.location.protocol !== 'file:') {
        fetch('assets/putrisatikens/pesan.txt')
          .then((res) => (res.ok ? res.text() : null))
          .then((text) => {
            if (text && text.trim()) {
              renderLetterLines(text.split(/\r?\n/));
            }
          })
          .catch(() => {});
      }
    }

    function showPhoto(index) {
      const total = SECRET_MEMORY_PHOTOS.length;
      if (!total) return;
      photoIdx = ((index % total) + total) % total;
      photoImg.style.opacity = '0.25';
      setTimeout(() => {
        photoImg.src = encodeURI(SECRET_MEMORY_PHOTOS[photoIdx]);
        if (counterEl) counterEl.textContent = `${photoIdx + 1} / ${total}`;
        photoImg.onload = () => {
          photoImg.style.opacity = '1';
        };
        if (photoImg.complete) photoImg.style.opacity = '1';
      }, 110);
    }

    function clearArmed() {
      armedKey = null;
      if (armedTimer) {
        clearTimeout(armedTimer);
        armedTimer = null;
      }
      eduCards.forEach((c) => c.classList.remove('is-merge-armed', 'is-drop-target'));
    }

    function openSecretPanel() {
      clearArmed();
      loadSecretLetter();
      showPhoto(photoIdx);

      if (pinInput) pinInput.value = '';
      if (pinError) pinError.textContent = '';
      if (lockCard) lockCard.classList.add('hidden');

      const wasHidden = panel.classList.contains('hidden');
      panel.classList.remove('hidden');
      panel.setAttribute('aria-hidden', 'false');

      if (wasHidden && window.gsap) {
        window.gsap.fromTo(
          panel,
          { opacity: 0, y: 24, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    }

    function closeSecretPanel() {
      if (panel.classList.contains('hidden')) return;
      const finishClose = () => {
        panel.classList.add('hidden');
        panel.setAttribute('aria-hidden', 'true');
        if (window.gsap) window.gsap.set(panel, { clearProps: 'all' });
        if (lockCard) {
          lockCard.classList.remove('hidden');
          if (window.gsap) {
            window.gsap.fromTo(
              lockCard,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'all' }
            );
          }
        }
      };

      if (window.gsap) {
        window.gsap.to(panel, {
          opacity: 0,
          y: 16,
          scale: 0.96,
          duration: 0.32,
          ease: 'power2.in',
          onComplete: finishClose,
        });
      } else {
        finishClose();
      }
    }

    /* Cek PIN 091217 */
    function checkPin(value) {
      const cleaned = (value || '').trim();
      if (cleaned === SECRET_PIN) {
        openSecretPanel();
        return true;
      }
      if (pinError) pinError.textContent = 'PIN belum tepat. Coba lagi atau cari penggabungannya.';
      if (pinInput) {
        pinInput.classList.remove('is-pin-shake');
        void pinInput.offsetWidth;
        pinInput.classList.add('is-pin-shake');
      }
      return false;
    }

    if (pinForm && pinInput) {
      pinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        checkPin(pinInput.value);
      });

      pinInput.addEventListener('input', () => {
        if (pinError) pinError.textContent = '';
        pinInput.classList.remove('is-pin-shake');
        if (pinInput.value.trim() === SECRET_PIN) {
          openSecretPanel();
        }
      });
    }

    eduCards.forEach((card) => {
      const key = card.getAttribute('data-edu-key');
      if (key !== 'sd' && key !== 'smp' && key !== 'sma') return;

      /* Cara 1: Drag & Gabung (Tarik kartu ke atas kartu pasangan) */
      card.addEventListener('dragstart', (e) => {
        draggedKey = key;
        card.classList.add('is-merge-armed');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', key);
        }
      });

      card.addEventListener('dragover', (e) => {
        if (draggedKey && isValidPair(draggedKey, key)) {
          e.preventDefault();
          card.classList.add('is-drop-target');
        }
      });

      card.addEventListener('dragleave', () => {
        card.classList.remove('is-drop-target');
      });

      card.addEventListener('drop', (e) => {
        e.preventDefault();
        if (draggedKey && isValidPair(draggedKey, key)) {
          openSecretPanel();
        }
        draggedKey = null;
        clearArmed();
      });

      card.addEventListener('dragend', () => {
        draggedKey = null;
        clearArmed();
      });

      /* Cara 2: Klik / Tap Berurutan (Nyaman di HP & Laptop: SD+SMP atau SMP+SMA) */
      card.addEventListener('click', () => {
        if (!armedKey) {
          armedKey = key;
          card.classList.add('is-merge-armed');
          armedTimer = setTimeout(clearArmed, 3500);
          return;
        }

        if (isValidPair(armedKey, key)) {
          openSecretPanel();
        } else if (armedKey === key) {
          clearArmed();
        } else {
          clearArmed();
          armedKey = key;
          card.classList.add('is-merge-armed');
          armedTimer = setTimeout(clearArmed, 3500);
        }
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => showPhoto(photoIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showPhoto(photoIdx + 1));
    if (closeBtn) closeBtn.addEventListener('click', closeSecretPanel);

    /* Geser / Swipe foto kenangan kanan-kiri di HP */
    if (photoStage) {
      photoStage.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
      }, { passive: true });

      photoStage.addEventListener('touchend', (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (dx < -45) showPhoto(photoIdx + 1);
        else if (dx > 45) showPhoto(photoIdx - 1);
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. MODAL CAROUSEL FOLDER (1 FOTO BESAR + SORONG / SWIPE KIRI-KANAN)
     ------------------------------------------------------------------------ */
  function initFolderCarousel() {
    const modal = document.getElementById('folder-modal');
    const modalClose = document.getElementById('folder-modal-close');
    const modalEyebrow = document.getElementById('folder-modal-eyebrow');
    const modalTitle = document.getElementById('folder-modal-title');
    const counterEl = document.getElementById('carousel-counter');
    const viewport = document.getElementById('carousel-viewport');
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');

    if (!modal || !viewport || !track) return;

    let currentItems = [];
    let currentIndex = 0;
    let isDragging = false;
    let startX = 0;
    let deltaX = 0;

    function updateSlidePosition(animate) {
      track.classList.toggle('is-dragging', !animate);
      track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

      if (counterEl && currentItems.length) {
        counterEl.textContent = `${currentIndex + 1} / ${currentItems.length}`;
      }

      if (dotsContainer) {
        Array.from(dotsContainer.children).forEach((dot, idx) => {
          dot.classList.toggle('is-active', idx === currentIndex);
          dot.setAttribute('aria-current', idx === currentIndex ? 'true' : 'false');
        });
      }
    }

    function goToSlide(index) {
      if (!currentItems.length) return;
      if (index < 0) {
        currentIndex = currentItems.length - 1;
      } else if (index >= currentItems.length) {
        currentIndex = 0;
      } else {
        currentIndex = index;
      }
      updateSlidePosition(true);
    }

    function openFolder(folderKey) {
      const folder = GALLERY_FOLDERS[folderKey];
      if (!folder || !folder.items.length) return;

      currentItems = folder.items;
      currentIndex = 0;

      if (modalEyebrow) modalEyebrow.textContent = folder.eyebrow;
      if (modalTitle) modalTitle.textContent = folder.title;

      track.textContent = '';
      if (dotsContainer) dotsContainer.textContent = '';

      currentItems.forEach((item, idx) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide px-1';

        const frame = document.createElement('div');
        frame.className =
          'w-full aspect-[4/3] max-h-[58vh] rounded-2xl overflow-hidden border border-[var(--border-glass)] bg-black/25 flex items-center justify-center';

        const img = document.createElement('img');
        img.src = encodeURI(item.src);
        img.alt = item.title;
        img.draggable = false;
        img.className = 'w-full h-full object-contain';
        frame.appendChild(img);

        const info = document.createElement('div');
        info.className = 'mt-4 text-center px-2';

        const titleEl = document.createElement('p');
        titleEl.className = 'font-display font-bold text-sm sm:text-base text-[var(--text-primary)]';
        titleEl.textContent = item.title;

        const captionEl = document.createElement('p');
        captionEl.className = 'text-xs text-[var(--text-secondary)] mt-1';
        captionEl.textContent = item.caption;

        info.appendChild(titleEl);
        info.appendChild(captionEl);
        slide.appendChild(frame);
        slide.appendChild(info);
        track.appendChild(slide);

        if (dotsContainer) {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'carousel-dot';
          dot.setAttribute('aria-label', `Tampilkan foto ${idx + 1}`);
          dot.addEventListener('click', () => goToSlide(idx));
          dotsContainer.appendChild(dot);
        }
      });

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      if (lenisInstance) lenisInstance.stop();

      updateSlidePosition(false);
    }

    function closeFolder() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
      if (lenisInstance) lenisInstance.start();
    }

    function onDragStart(clientX) {
      if (currentItems.length <= 1) return;
      isDragging = true;
      startX = clientX;
      deltaX = 0;
      track.classList.add('is-dragging');
    }

    function onDragMove(clientX) {
      if (!isDragging) return;
      deltaX = clientX - startX;
      const width = viewport.offsetWidth || 1;
      const dragPercent = (deltaX / width) * 100;
      const offsetPercent = -(currentIndex * 100) + dragPercent;
      track.style.transform = `translate3d(${offsetPercent}%, 0, 0)`;
    }

    function onDragEnd() {
      if (!isDragging) return;
      isDragging = false;
      const threshold = Math.min(70, (viewport.offsetWidth || 300) * 0.16);
      if (deltaX < -threshold) {
        goToSlide(currentIndex + 1);
      } else if (deltaX > threshold) {
        goToSlide(currentIndex - 1);
      } else {
        updateSlidePosition(true);
      }
      deltaX = 0;
    }

    viewport.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) onDragStart(e.touches[0].clientX);
    }, { passive: true });

    viewport.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches.length === 1) onDragMove(e.touches[0].clientX);
    }, { passive: true });

    viewport.addEventListener('touchend', onDragEnd);
    viewport.addEventListener('touchcancel', onDragEnd);

    viewport.addEventListener('mousedown', (e) => {
      e.preventDefault();
      onDragStart(e.clientX);
    });
    window.addEventListener('mousemove', (e) => {
      if (isDragging) onDragMove(e.clientX);
    });
    window.addEventListener('mouseup', () => {
      if (isDragging) onDragEnd();
    });

    document.querySelectorAll('[data-open-folder]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openFolder(btn.getAttribute('data-open-folder'));
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
    if (modalClose) modalClose.addEventListener('click', closeFolder);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeFolder();
    });

    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeFolder();
      if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
      if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
    });
  }

  /* ------------------------------------------------------------------------
     6. LENIS SMOOTH SCROLL + SINKRONISASI GSAP SCROLLTRIGGER & GSAP.TICKER
     ------------------------------------------------------------------------ */
  function initLenis() {
    if (prefersReducedMotion || typeof window.Lenis === 'undefined') {
      return null;
    }

    const lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      syncTouch: false,
      touchMultiplier: 1.4,
    });

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    lenisInstance = lenis;
    return lenis;
  }

  /* ------------------------------------------------------------------------
     7. SMOOTH SCROLL & ACTIVE STATE FLOATING GLASS PILL NAV
     ------------------------------------------------------------------------ */
  function setActiveNav(sectionKey) {
    document.querySelectorAll('[data-nav-section]').forEach((link) => {
      const isMatch = link.getAttribute('data-nav-section') === sectionKey;
      link.classList.toggle('is-active', isMatch);
    });
  }

  function initSmoothLinks() {
    const triggers = document.querySelectorAll('[data-scroll-to]');

    triggers.forEach((el) => {
      el.addEventListener('click', (event) => {
        const selector = el.getAttribute('data-scroll-to');
        if (!selector) return;

        if (selector === '#top' || selector === '#home') {
          event.preventDefault();
          setActiveNav('home');
          if (lenisInstance) {
            lenisInstance.scrollTo(0, { duration: 1.15 });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
          return;
        }

        const target = document.querySelector(selector);
        if (!target) return;

        event.preventDefault();
        const navOffset = window.innerWidth >= 768 ? 84 : 112;

        if (lenisInstance) {
          lenisInstance.scrollTo(target, {
            offset: -navOffset,
            duration: 1.15,
          });
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. PEMECAH TEKS JUDUL PER KATA (TANPA PLUGIN BERBAYAR SPLITTEXT)
     ------------------------------------------------------------------------ */
  function splitTextIntoWords(element) {
    if (!element || element.dataset.wordsSplit === 'true') return [];

    const rawText = element.textContent.trim().replace(/\s+/g, ' ');
    if (!rawText) return [];

    element.setAttribute('aria-label', rawText);

    const words = rawText.split(' ');
    const fragment = document.createDocumentFragment();
    const innerSpans = [];

    words.forEach((word, index) => {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;

      mask.appendChild(inner);
      fragment.appendChild(mask);
      innerSpans.push(inner);

      if (index < words.length - 1) {
        fragment.appendChild(document.createTextNode(' '));
      }
    });

    element.textContent = '';
    element.appendChild(fragment);
    element.dataset.wordsSplit = 'true';

    return innerSpans;
  }

  /* ------------------------------------------------------------------------
     9. ANIMASI GSAP + SCROLLTRIGGER TERISOLASI PER SECTION!
     - Saat di HOME: HANYA Home yang beranimasi 1 per 1.
     - Saat scroll ke ABOUT ME: BARU About Me masuk 1 per 1.
     - Saat scroll ke PORTOFOLIO / PENGALAMAN / EDUCATION / GALERI / KONTAK:
       HANYA section yang sedang terlihat di layar yang masuk 1 per 1!
     ------------------------------------------------------------------------ */
  function initAnimations() {
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true,
    });

    /* 1. Pecah semua teks judul per kata dan sembunyikan awal secara tegas */
    const splitHeadings = document.querySelectorAll('[data-split-words]');
    const homeWordSpans = [];

    splitHeadings.forEach((heading) => {
      const words = splitTextIntoWords(heading);
      if (!words.length) return;

      const isHomeOnly = heading.hasAttribute('data-home-only');
      gsap.set(words, { yPercent: 120, opacity: 0 });

      if (isHomeOnly) {
        homeWordSpans.push(...words);
      } else {
        /* Section selain Home: HANYA berjalan saat scroll benar-benar masuk layar! */
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          duration: 1.25,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 76%',
            end: 'bottom 10%',
            toggleActions: 'play none none reset',
          },
        });
      }
    });

    /* 2. Animasi KHUSUS HOME (Langsung berjalan begitu loading screen selesai) */
    const homeRevealEls = document.querySelectorAll('.home-reveal');
    gsap.set(homeRevealEls, { y: 26, opacity: 0 });

    const homeTl = gsap.timeline({ delay: 0.1 });
    if (homeWordSpans.length) {
      homeTl.to(homeWordSpans, {
        yPercent: 0,
        opacity: 1,
        duration: 1.25,
        stagger: 0.22,
        ease: 'power4.out',
      });
    }
    if (homeRevealEls.length) {
      homeTl.to(
        homeRevealEls,
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.14,
          ease: 'power3.out',
        },
        '-=0.75'
      );
    }

    /* 3. Animasi KHUSUS ABOUT ME (#tentang) — hanya jalan saat di-scroll ke About Me! */
    const aboutSection = document.getElementById('tentang');
    if (aboutSection) {
      const accentLine = aboutSection.querySelector('.hero-accent-line');
      const aboutFades = aboutSection.querySelectorAll('.hero-fade');
      const statItems = aboutSection.querySelectorAll('.stat-item');

      if (accentLine) {
        gsap.set(accentLine, { scaleX: 0, transformOrigin: 'left center' });
        gsap.to(accentLine, {
          scaleX: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: accentLine,
            start: 'top 78%',
            toggleActions: 'play none none reset',
          },
        });
      }

      if (aboutFades.length) {
        gsap.set(aboutFades, { y: 26, opacity: 0 });
        gsap.to(aboutFades, {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutSection,
            start: 'top 72%',
            toggleActions: 'play none none reset',
          },
        });
      }

      if (statItems.length) {
        gsap.set(statItems, { y: 42, scale: 0.88, opacity: 0 });
        gsap.to(statItems, {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.15,
          stagger: 0.18,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.stats-group',
            start: 'top 82%',
            toggleActions: 'play none none reset',
          },
        });
      }
    }

    /* 4. Stagger Kartu-Kartu per Section (Terisolasi, Hanya Jalan saat Di-Scroll ke Bagiannya!) */
    const animateStaggerGrid = (selector, triggerSelector, staggerVal) => {
      const items = document.querySelectorAll(selector);
      if (!items.length) return;
      gsap.set(items, { y: 40, opacity: 0 });
      gsap.to(items, {
        y: 0,
        opacity: 1,
        duration: 1.05,
        stagger: staggerVal,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: triggerSelector,
          start: 'top 78%',
          toggleActions: 'play none none reset',
        },
      });
    };

    animateStaggerGrid('.skill-card', '.skills-grid', 0.16);
    animateStaggerGrid('.exp-card', '.experience-grid', 0.18);
    animateStaggerGrid('.edu-card', '.education-grid', 0.14);
    animateStaggerGrid('.folder-trigger', '.folders-grid', 0.18);
    animateStaggerGrid('.social-card', '.social-grid', 0.11);

    /* 5. Parallax Ringan pada Oversized Statement Banner */
    const statementWrap = document.querySelector('.statement-wrap');
    if (statementWrap) {
      gsap.fromTo(
        statementWrap,
        { y: 22 },
        {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '.statement-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }

    /* 6. Tracker Aktif pada Floating Glass Pill Navigation (Home, About Me, Portofolio, Contact) */
    const sectionMap = [
      { id: '#home', nav: 'home' },
      { id: '#tentang', nav: 'tentang' },
      { id: '#portofolio', nav: 'portofolio' },
      { id: '#kontak', nav: 'kontak' },
    ];

    sectionMap.forEach(({ id, nav }) => {
      const section = document.querySelector(id);
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setActiveNav(nav),
        onEnterBack: () => setActiveNav(nav),
      });
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh(true);
      });
    }
    window.addEventListener('load', () => {
      ScrollTrigger.refresh(true);
    });
  }

  /* ------------------------------------------------------------------------
     BOOT APPLICATION
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    initIcons();
    initThemeToggle();
    initHeroBioCard();
    initSecretEducationEasterEgg();
    initFolderCarousel();
    initLenis();
    initSmoothLinks();

    // Jalankan preloader 6 detik dulu; setelah selesai baru ukur & aktifkan ScrollTrigger
    runPreloader(() => {
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          initAnimations();
          if (window.ScrollTrigger) {
            window.ScrollTrigger.refresh(true);
          }
        });
      });
    });
  });
})();
