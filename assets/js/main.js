/**
 * Fatahillah Akbar — Personal Portfolio Interactions
 * Pure Vanilla JavaScript (macOS Desktop × Creative Portfolio)
 */

(function () {
  'use strict';

  const PROJECT_DETAILS = {
    ecommerce: {
      filename: 'ecommerce-app.php',
      category: 'Web Fullstack · PKL Internal SMK Assalaam Bandung (2025 – 2026)',
      title: 'Interactive E-Commerce Web App',
      desc: 'Merancang dan membangun aplikasi web E-Commerce interaktif dari sisi frontend hingga backend sebagai proyek PKL Internal di SMK Assalaam Bandung.',
      highlights: [
        'Membangun manajemen katalog produk, detail item, dan keranjang belanja dinamis.',
        'Mengintegrasikan alur checkout hingga sistem pembayaran (Payment Gateway).',
        'Mengoptimalkan struktur basis data MySQL dan tampilan antarmuka agar responsif di desktop maupun smartphone.'
      ],
      stack: ['Laravel', 'PHP', 'MySQL Database', 'HTML & CSS', 'JavaScript']
    },
    unla: {
      filename: 'unla-portal.blade.php',
      category: 'Web Fullstack · PKL Universitas Langlangbuana (2026 · 3 Bulan)',
      title: 'Fullstack Web System — UNLA',
      desc: 'Pengalaman Praktik Kerja Lapangan (PKL) selama 3 bulan sebagai Fullstack Developer di Universitas Langlangbuana.',
      highlights: [
        'Merancang dan mengembangkan fitur aplikasi web berbasis fullstack sesuai kebutuhan sistem.',
        'Mengembangkan antarmuka pengguna (frontend) yang responsif serta mengelola logika backend dan basis data.',
        'Berkolaborasi bersama tim dalam pemeliharaan rutin dan penyelesaian kendala teknis sistem.'
      ],
      stack: ['Laravel', 'PHP', 'MySQL', 'Responsive UI', 'Team Collaboration']
    },
    flutter: {
      filename: 'main.dart',
      category: 'Mobile App Development · Flutter & Dart',
      title: 'Cross-Platform Mobile Apps',
      desc: 'Pengembangan aplikasi mobile yang cepat, bersih, dan konsisten antara desain UI/UX di Figma dan implementasi kode di Flutter & Dart.',
      highlights: [
        'Menerjemahkan wireframe dan sistem desain Figma menjadi komponen widget Flutter yang modular.',
        'Menerapkan navigasi multi-halaman, state management terstruktur, dan tata letak adaptif.',
        'Menjaga konsistensi tipografi, warna, serta pengalaman pengguna yang nyaman di berbagai ukuran layar.'
      ],
      stack: ['Flutter', 'Dart', 'Figma', 'Mobile UI/UX']
    },
    komik: {
      filename: 'fls3n-komik.ipx',
      category: 'Illustration & Digital Comic · FLS3N 2026',
      title: 'FLS3N Komik Digital 2026',
      desc: 'Karya komik digital yang berhasil meraih dua penghargaan sekaligus pada Festival & Lomba Seni Siswa Nasional (FLS3N) tahun 2026.',
      highlights: [
        'Juara 1 Komik Digital Tingkat Kabupaten Bandung (April 2026).',
        'Juara 2 Komik Digital Tingkat Provinsi Jawa Barat (Juli 2026).',
        'Menggabungkan penulisan alur cerita, panel visual dinamis, ekspresi karakter, dan pewarnaan digital.'
      ],
      stack: ['Ibis Paint X', 'Affinity', 'Character Design', 'Digital Storytelling']
    },
    branding: {
      filename: 'visual-brand.afdesign',
      category: 'Graphic Design & Branding',
      title: 'Visual Identity & Poster Series',
      desc: 'Eksplorasi desain grafis, tata letak editorial, dan identitas visual modern yang memadukan estetika bersih dan tipografi berkarakter.',
      highlights: [
        'Merancang komposisi poster, key visual, dan aset media sosial dengan hierarki informasi yang jelas.',
        'Mengolah ilustrasi vektor, retouching foto, dan sistem warna yang konsisten.',
        'Memanfaatkan Affinity, Figma, Photoshop, Illustrator, dan Canva sesuai kebutuhan medium.'
      ],
      stack: ['Affinity', 'Figma', 'Photoshop', 'Illustrator', 'Canva']
    },
    science: {
      filename: 'optimization.model',
      category: 'Kompetisi Sains Ruang Guru · 27 September 2026',
      title: 'Applied Math & Optimization Modeling',
      desc: 'Partisipasi aktif dalam Kompetisi Sains Ruang Guru pada kategori Matematika Terapan / Sains dengan pendekatan rekayasa perangkat lunak.',
      highlights: [
        'Memecahkan masalah kompleks yang melibatkan pemodelan data dan algoritma optimasi.',
        'Merancang solusi komputasional untuk tantangan sains menggunakan prinsip pengembangan perangkat lunak yang terukur.',
        'Mengasah logika algoritmik yang menunjang kualitas arsitektur kode web dan mobile.'
      ],
      stack: ['Applied Mathematics', 'Data Modeling', 'Optimization Algorithms', 'Logic']
    }
  };

  /* 1. Toast Notification Helper */
  const toastEl = document.getElementById('toastPill');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  /* 2. macOS Menu Bar Clock & Active Section Tracking */
  function initMenuBar() {
    const clockEl = document.getElementById('menubarClock');
    if (clockEl) {
      const updateClock = () => {
        const now = new Date();
        const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        clockEl.textContent = `${days[now.getDay()]} ${hh}:${mm}`;
      };
      updateClock();
      setInterval(updateClock, 30000);
    }

    const navItems = document.querySelectorAll('.menubar-item[data-nav]');
    const sections = Array.from(navItems)
      .map((item) => document.getElementById(item.dataset.nav))
      .filter(Boolean);

    if (sections.length > 0 && 'IntersectionObserver' in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navItems.forEach((link) => {
                link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* 3. Interactive Face Selection Box on PORTFOLIO O's */
  function initHeroSelection() {
    const faceNodes = document.querySelectorAll('.hero-o');
    faceNodes.forEach((node) => {
      const selectThis = () => {
        faceNodes.forEach((n) => n.classList.remove('is-selected'));
        node.classList.add('is-selected');
      };

      node.addEventListener('click', selectThis);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectThis();
        }
      });
    });

    // Floating folder quick jumps
    document.querySelectorAll('.floating-folder[data-jump]').forEach((folder) => {
      folder.addEventListener('click', () => {
        const target = document.querySelector(folder.dataset.jump);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* 4. macOS Dock Neighbor Wave & Click Actions */
  function initDock() {
    const dockItems = Array.from(document.querySelectorAll('.dock-item'));
    dockItems.forEach((item, index) => {
      item.addEventListener('mouseenter', () => {
        dockItems.forEach((el, i) => {
          el.classList.toggle('is-neighbor', Math.abs(i - index) === 1);
        });
      });

      item.addEventListener('mouseleave', () => {
        dockItems.forEach((el) => el.classList.remove('is-neighbor'));
      });

      item.addEventListener('click', () => {
        const toolName = item.dataset.tool || 'App';
        const desc = item.dataset.desc || '';
        const jumpTarget = item.dataset.jump;
        if (jumpTarget) {
          const section = document.querySelector(jumpTarget);
          if (section) section.scrollIntoView({ behavior: 'smooth' });
        }
        showToast(`${toolName} — ${desc}`);
      });
    });
  }

  /* 5. Interactive Tools Dropdown Menu */
  function initToolsMenu() {
    const menu = document.getElementById('toolsMenu');
    const infoBox = document.getElementById('toolInfoBox');
    if (!menu || !infoBox) return;

    const buttons = menu.querySelectorAll('.context-item');
    const activateTool = (btn) => {
      buttons.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      infoBox.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = btn.dataset.skill || btn.textContent;
      infoBox.appendChild(span);
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => activateTool(btn));
      btn.addEventListener('mouseenter', () => activateTool(btn));
    });
  }

  /* 6. Project Filtering & macOS Modal Preview */
  function initProjects() {
    const filterButtons = document.querySelectorAll('.filter-pill[data-filter]');
    const cards = document.querySelectorAll('.project-window[data-category]');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });

    const modal = document.getElementById('projectModal');
    const modalFilename = document.getElementById('modalFilename');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalStack = document.getElementById('modalStack');
    const closeDot = document.getElementById('modalCloseDot');
    const closeBtn = document.getElementById('modalCloseBtn');

    function openModal(projectId) {
      const data = PROJECT_DETAILS[projectId];
      if (!data || !modal) return;

      modalFilename.textContent = data.filename;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;

      modalHighlights.innerHTML = '';
      data.highlights.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        modalHighlights.appendChild(li);
      });

      modalStack.innerHTML = '';
      data.stack.forEach((tech) => {
        const chip = document.createElement('span');
        chip.textContent = tech;
        modalStack.appendChild(chip);
      });

      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open-project]').forEach((trigger) => {
      trigger.addEventListener('click', () => openModal(trigger.dataset.openProject));
    });

    closeDot?.addEventListener('click', closeModal);
    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* 7. Copy Contact Info & Form Handling */
  function initContact() {
    document.querySelectorAll('[data-copy]').forEach((el) => {
      el.addEventListener('click', () => {
        const value = el.dataset.copy;
        if (navigator.clipboard && value) {
          navigator.clipboard.writeText(value).then(() => {
            showToast(`Disalin ke clipboard: ${value}`);
          }).catch(() => {});
        }
      });
    });

    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        feedback.textContent = 'Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.';
        return;
      }

      const subject = encodeURIComponent(`Portofolio — Pesan dari ${name}`);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
      feedback.textContent = `Terima kasih, ${name}! Membuka aplikasi email Anda untuk mengirim pesan...`;
      showToast('Pesan siap dikirim ke Fatahillah Akbar');
      window.location.href = `mailto:ifatfatahillah3@gmail.com?subject=${subject}&body=${body}`;
      form.reset();
    });
  }

  /* 8. Scroll Reveal Animation */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMenuBar();
    initHeroSelection();
    initDock();
    initToolsMenu();
    initProjects();
    initContact();
    initReveal();
  });
})();
