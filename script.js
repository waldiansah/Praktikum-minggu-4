/* =========================================
   1. LOGIKA DARK MODE (TEMA)
   ========================================= */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Fungsi untuk update ikon secara konsisten
const updateIcon = (theme) => {
  if (theme === 'dark') {
    themeIcon.classList.replace('fa-moon', 'fa-sun');
  } else {
    themeIcon.classList.replace('fa-sun', 'fa-moon');
  }
};

themeToggle.addEventListener('click', () => {
  const isDark = body.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';

  body.setAttribute('data-theme', newTheme);
  updateIcon(newTheme);

  // Simpan pilihan agar tidak reset saat refresh halaman
  localStorage.setItem('portfolio-theme', newTheme);
});

// Cek tema yang tersimpan saat pertama kali halaman dimuat
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
  body.setAttribute('data-theme', savedTheme);
  updateIcon(savedTheme);
}

/* =========================================
   2. ANIMATION REVEAL (SCROLL EFFECT)
   ========================================= */
// Intersection Observer untuk memicu animasi saat elemen muncul di layar
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Sekali muncul, stop mengamati agar performa lebih ringan
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15, // Elemen muncul 15% baru animasi jalan
    rootMargin: '0px 0px -50px 0px', // Memberikan sedikit offset di bagian bawah
  }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* =========================================
   3. NAVBAR & SCROLL BEHAVIOR
   ========================================= */
const nav = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  // 1. Tambahkan shadow dan kecilkan padding navbar saat scroll
  if (window.scrollY > 50) {
    nav.style.padding = '0.8rem 0';
    nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
  } else {
    nav.style.padding = '1.2rem 0';
    nav.style.boxShadow = 'none';
  }
});

/* =========================================
   4. HANDLING FORM KONTAK (SIMULASI)
   ========================================= */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Ambil data (untuk keperluan pengembangan kedepan)
    const name = document.getElementById('name').value;

    // Tampilkan feedback sederhana
    alert(`Halo ${name}! Terima kasih sudah menghubungi saya. Pesan Anda sedang diproses.`);

    // Reset form setelah kirim
    this.reset();
  });
}

/* =========================================
   5. SMOOTH SCROLL UNTUK LINK NAVIGASI
   ========================================= */
// Menangani klik link navigasi agar scroll lebih halus di semua browser
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
      });
    }
  });
});
