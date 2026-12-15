/* ==========================================================================
   Interactive Bilingual CV Controller (EN / TR + Dark / Light Theme + Copy)
   ========================================================================== */

const translations = {
  en: {
    pageTitle: 'Mohamedalmujtaba Tagalsir Maarof Saed — Software Development & Autonomous UAV Systems',
    navExperience: 'Experience',
    navEducation: 'Education',
    navProjects: 'Projects',
    navCerts: 'Certifications',
    navSkills: 'Skills',
    navContact: 'Contact',
    statusBadge: 'Open to Internships, Scholarships & Engineering Collaborations',
    heroSubtitle: 'Software Development Student · Autonomous UAV Systems · C & Python',
    heroBio:
      'First-year Software Development student at Ondokuz Mayıs University with practical experience in autonomous unmanned aerial vehicle (UAV) systems and C/Python programming. Active software, avionics integration, and flight-test member of the TEKNOFEST Savaşan İHA team (Avcı Drone Takımı), combining structured problem-solving with hands-on software, electrical, and hardware integration.',
    btnDownloadEn: 'Download CV (EN)',
    btnDownloadTr: 'Download CV (TR)',
    btnLinkedIn: 'LinkedIn',
    btnGitHub: 'GitHub',
    hudTitle: 'Profile Telemetry',
    hudStatus: 'ONLINE · OMÜ',
    hudPhotoCaption: 'Software Development · C & Python',
    expPhotoCaption: 'Avcı Drone Takımı — TEKNOFEST Savaşan İHA',
    projActiveBadge: 'ACTIVE · TEKNOFEST',
    projGraphicLabel: 'Sanqour · UI & Brand Design',
    zoomHint: 'Click to enlarge',
    closeBtn: 'Close',
    contactGithubLabel: 'GitHub',
    hudLocLabel: 'Location',
    hudLocVal: 'Samsun, Turkey',
    hudUniLabel: 'University',
    hudUniVal: 'Ondokuz Mayıs University (B.Sc. Software Development)',
    hudTeamLabel: 'Active Team',
    hudTeamVal: 'Avcı Drone Takımı — TEKNOFEST Savaşan İHA',
    hudLangLabel: 'Languages',
    hudLangVal: 'Arabic (Native) · Turkish (C1) · English (Intermediate)',
    hudFocusLabel: 'Core Stack',
    expEyebrow: '01 / Experience',
    expSectionTitle: 'Engineering & Competition Experience',
    expRole: 'UAV Software, Integration & Flight Test Member',
    expOrg: 'Avcı Drone Takımı — TEKNOFEST Autonomous Combat UAV (Savaşan İHA)',
    expDate: '2026 – Present',
    expLocation: 'Samsun, Turkey',
    expB1:
      'Assembled UAV airframes and integrated avionics and electrical components, handling system wiring, power connections, and hardware setup.',
    expB2:
      'Configured and contributed to autonomous flight control software using <strong>PX4</strong> and <strong>ArduPilot</strong>, supporting computer vision–based target tracking integration.',
    expB3:
      'Piloted the UAV during field trials, executing pre-flight checks, calibration, flight testing, and troubleshooting across software and electrical subsystems.',
    eduEyebrow: '02 / Education',
    eduSectionTitle: 'Academic Background',
    eduOmuTitle: 'Ondokuz Mayıs University (OMÜ)',
    eduOmuDeg: 'B.Sc. in Software Development (Yazılım Geliştirme)',
    eduOmuDate: '2026 – Expected 2030',
    eduOmuLoc: 'Samsun, Turkey · 1st Year Undergraduate',
    eduCourseworkLabel: 'Relevant Coursework',
    courseC: 'C Programming',
    courseCalc: 'Calculus (Analiz I)',
    courseLinAlg: 'Linear Algebra',
    coursePhys: 'Physics I',
    eduHsTitle: 'Musab bin Umair Secondary School for Boys',
    eduHsDeg: 'High School Diploma',
    eduHsOrg: 'African Council',
    projEyebrow: '03 / Projects',
    projSectionTitle: 'Technical Projects',
    proj1Title: 'Autonomous Combat UAV Integration',
    proj1Date: '2026 – Present',
    proj1Desc:
      'End-to-end UAV assembly, electrical/avionics wiring, PX4 & ArduPilot autonomous flight configuration, computer vision target tracking integration, and field flight testing for TEKNOFEST Savaşan İHA.',
    proj2Title: 'Mini Market POS Console Automation',
    proj2Date: '2026',
    proj2Desc:
      'Console-based cashier automation system written in C utilizing arithmetic operations, compound assignment operators, explicit type casting, short-circuit evaluation, and do-while input validation loops.',
    proj3Title: 'Visual Identity & Technical UI Design',
    proj3Date: 'Sep 2025 – Sep 2026',
    proj3Desc:
      'Designed the "Sanqour" TEKNOFEST competition logo (Sep 2026), a software-themed LinkedIn banner (Jul 2026), and a custom icon & splash screen for a military aircraft fuel management desktop app (Sep 2025).',
    certEyebrow: '04 / Credentials',
    certSectionTitle: 'Certifications & Training',
    cert1Title: 'Turkish Language Proficiency Certificate (CEFR C1)',
    cert1Issuer: 'Ondokuz Mayıs University (OMÜ TÜRKÇE)',
    cert1Meta: 'Issued Jul 2026 · Certified C1 Level',
    cert2Title: 'Unmanned Marine Vehicle (USV) Training',
    cert2Issuer: 'T3 Foundation (Türkiye Teknoloji Takımı Vakfı)',
    cert2Meta: 'Jun 2026 · 20 Hours / 5 Days',
    skillsEyebrow: '05 / Capabilities',
    skillsSectionTitle: 'Technical Skills & Languages',
    skillProgTitle: 'Programming',
    skillUavTitle: 'UAV & FPV Systems',
    skillToolsTitle: 'Tools, Design & Core Strengths',
    langArName: 'Arabic',
    langArLevel: 'Native',
    langArNote: 'Mother tongue',
    langTrName: 'Turkish',
    langTrLevel: 'Advanced · C1',
    langTrNote: 'CEFR C1 Certified (OMÜ TÜRKÇE)',
    langEnName: 'English',
    langEnLevel: 'Intermediate',
    langEnNote: 'Technical proficiency',
    contactEyebrow: '06 / Get in Touch',
    contactSectionTitle: 'Contact & Downloads',
    contactHeading: "Let's connect on engineering, software, or UAV projects.",
    contactSub:
      'Feel free to reach out for internships (Staj), student engineering teams, scholarships, or software development collaborations.',
    contactEmailLabel: 'Email',
    contactPhoneLabel: 'Phone',
    contactLinkedinLabel: 'LinkedIn',
    contactLocationLabel: 'Location',
    contactLocationVal: 'Samsun, Turkey',
    copyBtn: 'Copy',
    copiedToast: 'Copied to clipboard!',
    openBtn: 'Open',
    footerRight: 'Built with clean HTML, CSS & JS · Hosted on GitHub Pages'
  },
  tr: {
    pageTitle: 'Mohamedalmujtaba Tagalsir Maarof Saed — Yazılım Geliştirme & Otonom İHA Sistemleri',
    navExperience: 'Deneyim',
    navEducation: 'Eğitim',
    navProjects: 'Projeler',
    navCerts: 'Sertifikalar',
    navSkills: 'Beceriler',
    navContact: 'İletişim',
    statusBadge: 'Staj, Burs ve Mühendislik İş Birliklerine Açık',
    heroSubtitle: 'Yazılım Geliştirme Öğrencisi · Otonom İHA Sistemleri · C & Python',
    heroBio:
      'Ondokuz Mayıs Üniversitesi Yazılım Geliştirme 1. sınıf öğrencisi; otonom insansız hava aracı (İHA) sistemleri ile C ve Python programlama alanlarında uygulamalı deneyime sahiptir. TEKNOFEST Savaşan İHA yarışmasına hazırlanan Avcı Drone Takımı bünyesinde yazılım, aviyonik entegrasyon ve uçuş testi üyesi olarak görev almakta; sistemli problem çözme yaklaşımıyla yazılım, elektrik ve donanım sistemlerini bir araya getirmektedir.',
    btnDownloadEn: 'CV İndir (EN)',
    btnDownloadTr: 'CV İndir (TR)',
    btnLinkedIn: 'LinkedIn',
    btnGitHub: 'GitHub',
    hudTitle: 'Profil Özeti',
    hudStatus: 'AKTİF · OMÜ',
    hudPhotoCaption: 'Yazılım Geliştirme · C & Python',
    expPhotoCaption: 'Avcı Drone Takımı — TEKNOFEST Savaşan İHA',
    projActiveBadge: 'AKTİF · TEKNOFEST',
    projGraphicLabel: 'Sanqour · Görsel Kimlik & UI',
    zoomHint: 'Büyütmek için tıkla',
    closeBtn: 'Kapat',
    contactGithubLabel: 'GitHub',
    hudLocLabel: 'Konum',
    hudLocVal: 'Samsun, Türkiye',
    hudUniLabel: 'Üniversite',
    hudUniVal: 'Ondokuz Mayıs Üniversitesi (Yazılım Geliştirme)',
    hudTeamLabel: 'Aktif Takım',
    hudTeamVal: 'Avcı Drone Takımı — TEKNOFEST Savaşan İHA',
    hudLangLabel: 'Diller',
    hudLangVal: 'Arapça (Ana Dil) · Türkçe (C1) · İngilizce (Orta)',
    hudFocusLabel: 'Odak Alanları',
    expEyebrow: '01 / Deneyim',
    expSectionTitle: 'Mühendislik ve Yarışma Deneyimi',
    expRole: 'İHA Yazılım, Sistem Entegrasyonu ve Uçuş Testi Üyesi',
    expOrg: 'Avcı Drone Takımı — TEKNOFEST Savaşan İHA Kategorisi',
    expDate: '2026 – Devam Ediyor',
    expLocation: 'Samsun, Türkiye',
    expB1:
      'İHA gövde montajını gerçekleştirdi; aviyonik ve elektrik bileşenlerinin bağlantılarını, kablolamasını ve donanım kurulumunu yaptı.',
    expB2:
      '<strong>PX4</strong> ve <strong>ArduPilot</strong> tabanlı otonom uçuş kontrol yazılımlarının yapılandırılmasında ve bilgisayarlı görü (Computer Vision) tabanlı hedef takibi entegrasyonunda görev aldı.',
    expB3:
      'Saha testlerinde İHA\'nın uçuşunu gerçekleştirdi; uçuş öncesi kontroller, kalibrasyon, uçuş testleri ile yazılım ve elektrik alt sistemlerindeki arıza giderme süreçlerini yürüttü.',
    eduEyebrow: '02 / Eğitim',
    eduSectionTitle: 'Eğitim Bilgileri',
    eduOmuTitle: 'Ondokuz Mayıs Üniversitesi (OMÜ)',
    eduOmuDeg: 'Yazılım Geliştirme (Lisans)',
    eduOmuDate: '2026 – 2030 (Beklenen)',
    eduOmuLoc: 'Samsun, Türkiye · 1. Sınıf Lisans Öğrencisi',
    eduCourseworkLabel: 'İlgili Dersler',
    courseC: 'C Programlama',
    courseCalc: 'Analiz I',
    courseLinAlg: 'Lineer Cebir',
    coursePhys: 'Fizik I',
    eduHsTitle: 'Musab bin Umair Erkek Lisesi',
    eduHsDeg: 'Lise Diploması',
    eduHsOrg: 'Afrika Konseyi',
    projEyebrow: '03 / Projeler',
    projSectionTitle: 'Teknik Projeler',
    proj1Title: 'Otonom Savaşan İHA Sistem Entegrasyonu',
    proj1Date: '2026 – Devam Ediyor',
    proj1Desc:
      'TEKNOFEST Savaşan İHA kapsamında uçtan uca İHA montajı, aviyonik ve elektrik kablolaması, PX4 & ArduPilot otonom uçuş yapılandırması, bilgisayarlı görü entegrasyonu ve saha uçuş testleri.',
    proj2Title: 'Mini Market Kasa Otomasyonu',
    proj2Date: '2026',
    proj2Desc:
      'Aritmetik işlemler, bileşik atama operatörleri, açık tür dönüşümü (explicit type casting), kısa devre mantıksal değerlendirme ve do-while girdi doğrulama döngüleriyle C dilinde geliştirilen konsol uygulaması.',
    proj3Title: 'Görsel Kimlik ve Teknik Arayüz Tasarımları',
    proj3Date: 'Eyl 2025 – Eyl 2026',
    proj3Desc:
      'TEKNOFEST kapsamındaki "Sanqour" takımı/projesi için logo (Eyl 2026), yazılım temalı LinkedIn profil kapağı (Tem 2026) ve askeri uçak yakıt yönetimi masaüstü uygulaması için ikon & açılış ekranı (Eyl 2025).',
    certEyebrow: '04 / Sertifikalar',
    certSectionTitle: 'Sertifikalar ve Eğitimler',
    cert1Title: 'Türkçe Yeterlilik Sertifikası (CEFR C1)',
    cert1Issuer: 'Ondokuz Mayıs Üniversitesi (OMÜ TÜRKÇE)',
    cert1Meta: 'Tem 2026 · CEFR C1 Sertifikalı',
    cert2Title: 'İnsansız Deniz Aracı Eğitimi Katılım Sertifikası',
    cert2Issuer: 'Türkiye Teknoloji Takımı (T3) Vakfı',
    cert2Meta: 'Haz 2026 · 5 Gün / 20 Saat',
    skillsEyebrow: '05 / Yetkinlikler',
    skillsSectionTitle: 'Teknik Beceriler ve Diller',
    skillProgTitle: 'Programlama',
    skillUavTitle: 'İHA ve FPV Sistemleri',
    skillToolsTitle: 'Araçlar, Tasarım ve Temel Yetkinlikler',
    langArName: 'Arapça',
    langArLevel: 'Ana Dil',
    langArNote: 'Ana dil seviyesi',
    langTrName: 'Türkçe',
    langTrLevel: 'İleri · C1',
    langTrNote: 'CEFR C1 Sertifikalı (OMÜ TÜRKÇE)',
    langEnName: 'İngilizce',
    langEnLevel: 'Orta Düzey',
    langEnNote: 'Teknik terminolojiye hâkim',
    contactEyebrow: '06 / İletişim',
    contactSectionTitle: 'İletişim ve CV İndirme',
    contactHeading: 'Yazılım, mühendislik veya İHA projeleri için iletişime geçebilirsiniz.',
    contactSub:
      'Staj fırsatları, mühendislik takımları, burs başvuruları veya yazılım geliştirme iş birlikleri için bana doğrudan ulaşabilirsiniz.',
    contactEmailLabel: 'E-posta',
    contactPhoneLabel: 'Telefon',
    contactLinkedinLabel: 'LinkedIn',
    contactLocationLabel: 'Konum',
    contactLocationVal: 'Samsun, Türkiye',
    copyBtn: 'Kopyala',
    copiedToast: 'Panoya kopyalandı!',
    openBtn: 'Aç',
    footerRight: 'HTML, CSS ve JS ile geliştirildi · GitHub Pages üzerinde yayında'
  }
};

document.documentElement.classList.add('js-enabled');

function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  try {
    localStorage.setItem('cv-lang', lang);
  } catch (_) {}
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');
  if (sunIcon && moonIcon) {
    sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    moonIcon.style.display = theme === 'light' ? 'block' : 'none';
  }
  try {
    localStorage.setItem('cv-theme', theme);
  } catch (_) {}
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize language & theme
  let savedLang = 'en';
  let savedTheme = 'dark';
  try {
    savedLang = localStorage.getItem('cv-lang') || 'en';
    savedTheme = localStorage.getItem('cv-theme') || 'dark';
  } catch (_) {}

  applyLanguage(savedLang);
  applyTheme(savedTheme);

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Theme switcher
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Copy to clipboard buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      const currentLang = document.documentElement.lang || 'en';
      const msg = (translations[currentLang] || translations.en).copiedToast;
      try {
        await navigator.clipboard.writeText(val);
        showToast(msg);
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = val;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        showToast(msg);
      }
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Lightbox for photos
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, captionKey) {
    if (!lightbox || !lightboxImg) return;
    const currentLang = document.documentElement.lang || 'en';
    const dict = translations[currentLang] || translations.en;
    lightboxImg.src = src;
    if (lightboxCaption) {
      lightboxCaption.textContent = (captionKey && dict[captionKey]) || '';
    }
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('open');
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.getAttribute('data-lightbox-src'), el.getAttribute('data-lightbox-caption'));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  window.addEventListener(
    'scroll',
    () => {
      let currentId = '';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 130) {
          currentId = sec.id;
        }
      });
      navAnchors.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    },
    { passive: true }
  );
});
