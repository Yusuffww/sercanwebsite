/**
 * =========================================================================
 *                   PROJE YAPILANDIRMASI / CONFIGURATION
 * =========================================================================
 * Bu bölüm, projelerinizin ismini, kategorisini, klasör yolunu ve kapak 
 * görselinin dosya adını kolayca değiştirebilmeniz için hazırlanmıştır.
 * Herhangi bir kapak görselini değiştirmek istediğinizde veya yeni görsel 
 * eklediğinizde bu array'i güncellemeniz yeterlidir.
 */

const PROJECTS_CONFIG = {
  // 1. BAHÇE DEKORASYON PROJESİ
  // Klasör Yolu: assets/projects/bahce-dekorasyon
  // Kapak Görseli: IMG-20260613-WA0018.jpg (Satır 21)
  "bahce-dekorasyon": {
    title: "Bahçe Dekorasyon",
    category: "Peyzaj & Dış Mekan Tasarımı",
    folder: "assets/projects/bahce-dekorasyon",
    cover: "assets/projects/bahce-dekorasyon/IMG-20260613-WA0018.jpg",
    images: [
      "assets/projects/bahce-dekorasyon/DOSYA (104).JPG",
      "assets/projects/bahce-dekorasyon/DOSYA (114).JPG",
      "assets/projects/bahce-dekorasyon/DOSYA (116).JPG",
      "assets/projects/bahce-dekorasyon/DOSYA (128).JPG",
      "assets/projects/bahce-dekorasyon/DOSYA (184).JPG",
      "assets/projects/bahce-dekorasyon/DOSYA (42).JPG",
      "assets/projects/bahce-dekorasyon/DOSYA (77).JPG",
      "assets/projects/bahce-dekorasyon/IMG-20260612-WA0064.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260612-WA0065.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260612-WA0135.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260612-WA0152.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260612-WA0393.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260612-WA0418.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260612-WA0435.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260613-WA0018.jpg", // Kapak görseli galeride de yer alsın
      "assets/projects/bahce-dekorasyon/IMG-20260613-WA0022.jpg",
      "assets/projects/bahce-dekorasyon/IMG-20260614-WA0049.jpg"
    ]
  },

  // 2. ÇELİK YAPIM VE ALÇIPAN PROJESİ
  // Klasör Yolu: assets/projects/celik-yapim-ve-alcipan
  // Kapak Görseli: IMG-20260613-WA0006.jpg (Satır 47)
  "celik-yapim-ve-alcipan": {
    title: "Çelik Yapım ve Alçıpan",
    category: "Konstrüksiyon & Asma Tavan",
    folder: "assets/projects/celik-yapim-ve-alcipan",
    cover: "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0006.jpg",
    images: [
      "assets/projects/celik-yapim-ve-alcipan/DOSYA (109).JPG",
      "assets/projects/celik-yapim-ve-alcipan/DOSYA (144).JPG",
      "assets/projects/celik-yapim-ve-alcipan/DOSYA (153).JPG",
      "assets/projects/celik-yapim-ve-alcipan/DOSYA (38).JPG",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260612-WA0277.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260612-WA0377.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260612-WA0401.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260612-WA0412.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0001.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0004.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0005.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0006.jpg", // Kapak görseli
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0007.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0009.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0024.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0026.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0027.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0028.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0029.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0031.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0032.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0033.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0034.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0036.jpg",
      "assets/projects/celik-yapim-ve-alcipan/IMG-20260613-WA0037.jpg"
    ]
  },

  // 3. DIŞ CEPHE PROJESİ
  // Klasör Yolu: assets/projects/dis-cephe
  // Kapak Görseli: DOSYA (46).JPG (Satır 83)
  "dis-cephe": {
    title: "Dış Cephe",
    category: "Modern Mimari Cephe Tasarımı",
    folder: "assets/projects/dis-cephe",
    cover: "assets/projects/dis-cephe/DOSYA (46).JPG",
    images: [
      "assets/projects/dis-cephe/DOSYA (106).JPG",
      "assets/projects/dis-cephe/DOSYA (12).JPG",
      "assets/projects/dis-cephe/DOSYA (146).JPG",
      "assets/projects/dis-cephe/DOSYA (170).JPG",
      "assets/projects/dis-cephe/DOSYA (46).JPG", // Kapak görseli
      "assets/projects/dis-cephe/DOSYA (81).JPG",
      "assets/projects/dis-cephe/IMG-20260612-WA0047.jpg",
      "assets/projects/dis-cephe/IMG-20260612-WA0114.jpg",
      "assets/projects/dis-cephe/IMG-20260612-WA0282.jpg",
      "assets/projects/dis-cephe/IMG-20260612-WA0413.jpg",
      "assets/projects/dis-cephe/IMG-20260613-WA0018.jpg",
      "assets/projects/dis-cephe/IMG-20260613-WA0022.jpg",
      "assets/projects/dis-cephe/IMG-20260613-WA0023.jpg"
    ]
  },

  // 4. DUVAR KAĞIDI PROJESİ
  // Klasör Yolu: assets/projects/duvar-kagidi
  // Kapak Görseli: DOSYA (62).JPG (Satır 107)
  "duvar-kagidi": {
    title: "Duvar Kağıdı",
    category: "Lüks Yüzey & Duvar Kaplama",
    folder: "assets/projects/duvar-kagidi",
    cover: "assets/projects/duvar-kagidi/DOSYA (62).JPG",
    images: [
      "assets/projects/duvar-kagidi/DOSYA (10).JPG",
      "assets/projects/duvar-kagidi/DOSYA (130).JPG",
      "assets/projects/duvar-kagidi/DOSYA (28).JPG",
      "assets/projects/duvar-kagidi/DOSYA (29).JPG",
      "assets/projects/duvar-kagidi/DOSYA (62).JPG", // Kapak görseli
      "assets/projects/duvar-kagidi/IMG-20260612-WA0045.jpg",
      "assets/projects/duvar-kagidi/IMG-20260612-WA0053.jpg",
      "assets/projects/duvar-kagidi/IMG-20260612-WA0121.jpg",
      "assets/projects/duvar-kagidi/IMG-20260612-WA0462.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0011.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0012.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0013.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0014.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0015.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0017.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0043.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0044.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0046.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0047.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0052.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0053.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0054.jpg",
      "assets/projects/duvar-kagidi/IMG-20260613-WA0055.jpg",
      "assets/projects/duvar-kagidi/IMG-20260614-WA0026.jpg",
      "assets/projects/duvar-kagidi/IMG-20260614-WA0027.jpg",
      "assets/projects/duvar-kagidi/IMG-20260614-WA0034.jpg",
      "assets/projects/duvar-kagidi/IMG-20260614-WA0035.jpg",
      "assets/projects/duvar-kagidi/IMG-20260614-WA0036.jpg",
      "assets/projects/duvar-kagidi/IMG-20260614-WA0037.jpg",
      "assets/projects/duvar-kagidi/IMG-20260614-WA0046.jpg"
    ]
  },

  // 5. İÇ MEKAN PROJESİ
  // Klasör Yolu: assets/projects/ic-mekan
  // Kapak Görseli: DOSYA (53).JPG (Satır 148)
  "ic-mekan": {
    title: "İç Mekan",
    category: "Lüks Konut İç Mimarlık",
    folder: "assets/projects/ic-mekan",
    cover: "assets/projects/ic-mekan/DOSYA (53).JPG",
    images: [
      "assets/projects/ic-mekan/DOSYA (112).JPG",
      "assets/projects/ic-mekan/DOSYA (119).JPG",
      "assets/projects/ic-mekan/DOSYA (137).JPG",
      "assets/projects/ic-mekan/DOSYA (143).JPG",
      "assets/projects/ic-mekan/DOSYA (145).JPG",
      "assets/projects/ic-mekan/DOSYA (147).JPG",
      "assets/projects/ic-mekan/DOSYA (162).JPG",
      "assets/projects/ic-mekan/DOSYA (16).JPG",
      "assets/projects/ic-mekan/DOSYA (177).JPG",
      "assets/projects/ic-mekan/DOSYA (181).JPG",
      "assets/projects/ic-mekan/DOSYA (182).JPG",
      "assets/projects/ic-mekan/DOSYA (32).JPG",
      "assets/projects/ic-mekan/DOSYA (40).JPG",
      "assets/projects/ic-mekan/DOSYA (49).JPG",
      "assets/projects/ic-mekan/DOSYA (53).JPG", // Kapak görseli
      "assets/projects/ic-mekan/DOSYA (60).JPG",
      "assets/projects/ic-mekan/DOSYA (67).JPG",
      "assets/projects/ic-mekan/DOSYA (71).JPG",
      "assets/projects/ic-mekan/DOSYA (96).JPG",
      "assets/projects/ic-mekan/DOSYA (97).JPG",
      "assets/projects/ic-mekan/IMG-20260612-WA0001.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0089.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0094.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0134.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0139.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0141.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0149.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0151.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0264.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0326 - Kopya.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0334.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0337 - Kopya - Kopya.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0339 - Kopya - Kopya.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0366 - Kopya - Kopya - Kopya - Kopya.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0408.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0439.jpg",
      "assets/projects/ic-mekan/IMG-20260612-WA0440 - Kopya - Kopya - Kopya - Kopya.jpg",
      "assets/projects/ic-mekan/IMG-20260613-WA0019.jpg",
      "assets/projects/ic-mekan/IMG-20260613-WA0020.jpg",
      "assets/projects/ic-mekan/IMG-20260613-WA0044.jpg",
      "assets/projects/ic-mekan/IMG-20260614-WA0003.jpg",
      "assets/projects/ic-mekan/IMG-20260614-WA0010.jpg",
      "assets/projects/ic-mekan/IMG-20260614-WA0012.jpg",
      "assets/projects/ic-mekan/IMG-20260614-WA0013.jpg"
    ]
  },

  // 6. POLİÜRETAN PROJESİ
  // Klasör Yolu: assets/projects/poli-uretan
  // Kapak Görseli: IMG-20260614-WA0069.jpg (Satır 205)
  "poli-uretan": {
    title: "Poli Üretan",
    category: "Klasik & Modern Çıtalama",
    folder: "assets/projects/poli-uretan",
    cover: "assets/projects/poli-uretan/IMG-20260614-WA0069.jpg",
    images: [
      "assets/projects/poli-uretan/IMG-20260614-WA0054.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0056.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0057.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0059.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0060.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0063.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0064.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0065.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0067.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0068.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0069.jpg", // Kapak görseli
      "assets/projects/poli-uretan/IMG-20260614-WA0070.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0071.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0072.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0073.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0077.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0078.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0079.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0080.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0081.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0082.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0083.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0085.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0086.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0090.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0091.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0092.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0094.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0095.jpg",
      "assets/projects/poli-uretan/IMG-20260614-WA0096.jpg"
    ]
  }
};

/**
 * =========================================================================
 *                         DOKÜMAN YÜKLENME ANINDA
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Projeleri Grid'e Dökme
  renderProjects();

  // 2. Özel Cursor Follower (Dokunmatik Cihazlar Hariç)
  initCustomCursor();

  // 3. Yapışkan Menü ve Scroll Yönetimi
  initStickyHeader();

  // 4. Scroll Reveal (Aşağı Kaydırdıkça Animasyonlu Açılma)
  initScrollReveal();

  // 5. İstatistik Sayaç Animasyonu
  initStatsCounter();

  // 6. Lightbox Galeri Motoru
  initLightbox();

  // 7. Mobil Menü Drawer
  initMobileMenu();

  // 8. İletişim Formu Başarı Yönetimi (Netlify Forms için AJAX)
  initContactForm();
});

/**
 * PROJELERİ DİNAMİK RENDER ETME
 */
function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.innerHTML = ''; // İçini temizle

  // Proje nesnelerini tek tek grid kartı olarak oluştur
  Object.keys(PROJECTS_CONFIG).forEach((key, index) => {
    const project = PROJECTS_CONFIG[key];
    
    // Grid'de lüks, asimetrik bir his oluşturmak için sıralı olarak bazılarının genişliğini değiştirelim
    const isLargeCard = index % 3 === 0; // Her 3 karttan biri asimetrik olarak biraz daha geniş dursun (ör. md:col-span-2)
    const spanClass = isLargeCard ? 'lg:col-span-2' : 'lg:col-span-1';

    const card = document.createElement('div');
    card.className = `project-card group cursor-pointer relative overflow-hidden rounded-xl bg-[#141416] border border-white/5 shadow-2xl h-[420px] reveal ${spanClass}`;
    // Gecikmeli reveal ekleyelim
    card.classList.add(`delay-${(index % 5 + 1) * 100}`);

    card.innerHTML = `
      <!-- Proje Kapak Resmi -->
      <div class="project-card-zoom absolute inset-0 w-full h-full">
        <img src="${project.cover}" alt="${project.title}" class="w-full h-full object-cover filter brightness-[0.7] contrast-[1.05]" loading="lazy">
        <!-- Karanlık Lüks Degradeli Katman -->
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
      </div>

      <!-- Bilgi ve Detay İçeriği -->
      <div class="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500 z-10">
        <!-- Küçük Kategori Etiketi -->
        <span class="text-xs uppercase tracking-widest text-[#c5a880] mb-2 font-medium opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          ${project.category}
        </span>
        <!-- Proje Başlığı -->
        <h3 class="font-serif-luxury text-2xl lg:text-3xl text-white font-semibold leading-tight group-hover:text-[#f3e5ab] transition-colors duration-300">
          ${project.title}
        </h3>
        
        <!-- Keşfet Buton ve Çizgi Animasyonu -->
        <div class="mt-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
          <span class="text-sm font-medium tracking-wide text-white">PROJEYİ İNCELE</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-[#c5a880] transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>

      <!-- Lüks İnce Altın Kenarlık Çerçevesi (Hover Durumunda Büyür) -->
      <div class="absolute inset-0 border border-[#c5a880]/0 group-hover:border-[#c5a880]/30 rounded-xl transition-all duration-500 pointer-events-none"></div>
    `;

    // Tıklanma Event'i
    card.addEventListener('click', () => {
      openLightbox(key);
    });

    container.appendChild(card);
  });
}

/**
 * ÖZEL CURSOR TAKİP MEKANİZMASI
 */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const follower = document.querySelector('.custom-cursor-follower');

  if (!cursor || !follower) return;

  // Sadece fare kullanan cihazlarda gösterilsin
  document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    follower.style.display = 'block';
    
    // Küçük nokta
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    // Büyük takipçi halka (CSS geçişi sayesinde hafif yumuşak gecikmeli gelir)
    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
    follower.style.display = 'none';
  });

  // Tıklanabilir elementlerde büyütme efekti
  const hoverables = document.querySelectorAll('a, button, [role="button"], .project-card, input, textarea');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('custom-cursor-hover');
      follower.classList.add('custom-cursor-follower-hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('custom-cursor-hover');
      follower.classList.remove('custom-cursor-follower-hover');
    });
  });
}

/**
 * YAPIŞKAN STICKY MENÜ
 */
function initStickyHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('nav-glass-scrolled');
    } else {
      header.classList.remove('nav-glass-scrolled');
    }
  });
}

/**
 * SCROLL REVEAL (AŞAĞI KAYDIRDIKÇA AÇILMA)
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('reveal-left')) {
          entry.target.classList.add('reveal-left-active');
        } else if (entry.target.classList.contains('reveal-right')) {
          entry.target.classList.add('reveal-right-active');
        } else {
          entry.target.classList.add('reveal-active');
        }
        // Bir kere tetiklendikten sonra observer'dan çıkaralım (animasyon kalıcı kalır)
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // Elementin %10'u göründüğünde başla
    rootMargin: "0px 0px -50px 0px" // Alt tarafta biraz pay bırak
  });

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });
}

/**
 * İSTATİSTİK SAYAÇ ANİMASYONU
 */
function initStatsCounter() {
  const statsSection = document.getElementById('about-stats');
  if (!statsSection) return;

  const statItems = statsSection.querySelectorAll('[data-target]');
  let animated = false;

  const countUp = (item) => {
    const target = parseInt(item.getAttribute('data-target'), 10);
    const suffix = item.getAttribute('data-suffix') || '';
    const prefix = item.getAttribute('data-prefix') || '';
    let count = 0;
    const duration = 2000; // 2 saniye sürsün
    const increment = target / (duration / 16); // ~60fps kare hızı

    const updateCount = () => {
      count += increment;
      if (count < target) {
        item.innerText = prefix + Math.floor(count) + suffix;
        requestAnimationFrame(updateCount);
      } else {
        item.innerText = prefix + target + suffix;
      }
    };

    updateCount();
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        statItems.forEach(item => countUp(item));
        animated = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  statsObserver.observe(statsSection);
}

/**
 * MOBİL MENÜ YÖNETİMİ
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const links = document.querySelectorAll('.mobile-drawer-link');

  if (!menuBtn || !drawer || !closeBtn) return;

  const toggleMenu = (open) => {
    if (open) {
      drawer.classList.remove('translate-x-full');
      document.body.style.overflow = 'hidden'; // Arka plan kaymasını engelle
    } else {
      drawer.classList.add('translate-x-full');
      document.body.style.overflow = '';
    }
  };

  menuBtn.addEventListener('click', () => toggleMenu(true));
  closeBtn.addEventListener('click', () => toggleMenu(false));

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });
}

/**
 * LIGHTBOX GALERİ MOTORU
 */
let currentProjectKey = '';
let currentImageIndex = 0;

function initLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!lightbox || !closeBtn || !prevBtn || !nextBtn) return;

  // Kapatma Eventleri
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    // Sadece siyah arka plana tıklandığında kapansın, resme tıklandığında değil
    if (e.target === lightbox || e.target.id === 'lightbox-container') {
      closeLightbox();
    }
  });

  // Navigasyon Eventleri
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(-1);
  });
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(1);
  });

  // Klavye Kontrolleri
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      navigateLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      navigateLightbox(1);
    }
  });
}

function openLightbox(projectKey) {
  const project = PROJECTS_CONFIG[projectKey];
  if (!project || !project.images.length) return;

  currentProjectKey = projectKey;
  currentImageIndex = 0;

  const lightbox = document.getElementById('lightbox-modal');
  const projectTitle = document.getElementById('lightbox-project-title');
  const categoryTitle = document.getElementById('lightbox-category-title');

  projectTitle.innerText = project.title;
  categoryTitle.innerText = project.category;

  // Lightbox'ı göster
  lightbox.classList.remove('hidden');
  lightbox.classList.add('flex');
  document.body.style.overflow = 'hidden'; // Sayfa kaymasını kapa

  // Resmi yükle ve alt resimleri (thumbnails) çiz
  updateLightboxImage();
  renderLightboxThumbnails();
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) return;

  lightbox.classList.add('hidden');
  lightbox.classList.remove('flex');
  document.body.style.overflow = ''; // Sayfa kaymasını aç
  
  currentProjectKey = '';
  currentImageIndex = 0;
}

function navigateLightbox(direction) {
  const project = PROJECTS_CONFIG[currentProjectKey];
  if (!project) return;

  const total = project.images.length;
  currentImageIndex = (currentImageIndex + direction + total) % total;

  updateLightboxImage();
  updateActiveThumbnail();
}

function updateLightboxImage() {
  const project = PROJECTS_CONFIG[currentProjectKey];
  if (!project) return;

  const imgPath = project.images[currentImageIndex];
  const mainImg = document.getElementById('lightbox-main-img');
  const counter = document.getElementById('lightbox-counter');
  const spinner = document.getElementById('lightbox-spinner');

  if (!mainImg || !counter) return;

  // Görsel yüklenene kadar skeleton/spinner göster
  if (spinner) spinner.classList.remove('hidden');
  mainImg.style.opacity = '0.3';

  // Resim kaynağını değiştir
  mainImg.src = imgPath;
  
  mainImg.onload = () => {
    if (spinner) spinner.classList.add('hidden');
    mainImg.style.opacity = '1';
  };

  // Sayacı güncelle (örneğin: 3 / 15)
  counter.innerText = `${currentImageIndex + 1} / ${project.images.length}`;
}

function renderLightboxThumbnails() {
  const container = document.getElementById('lightbox-thumbnails');
  const project = PROJECTS_CONFIG[currentProjectKey];

  if (!container || !project) return;

  container.innerHTML = ''; // Temizle

  project.images.forEach((img, idx) => {
    const thumb = document.createElement('div');
    thumb.className = `flex-shrink-0 w-16 h-16 rounded-md overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
      idx === currentImageIndex ? 'border-[#c5a880] scale-105 opacity-100' : 'border-transparent opacity-40 hover:opacity-75'
    }`;
    thumb.setAttribute('data-index', idx);

    thumb.innerHTML = `
      <img src="${img}" alt="Thumbnail ${idx + 1}" class="w-full h-full object-cover">
    `;

    thumb.addEventListener('click', (e) => {
      e.stopPropagation();
      currentImageIndex = idx;
      updateLightboxImage();
      updateActiveThumbnail();
    });

    container.appendChild(thumb);
  });
}

function updateActiveThumbnail() {
  const container = document.getElementById('lightbox-thumbnails');
  if (!container) return;

  const thumbs = container.querySelectorAll('[data-index]');
  thumbs.forEach(thumb => {
    const idx = parseInt(thumb.getAttribute('data-index'), 10);
    if (idx === currentImageIndex) {
      thumb.className = 'flex-shrink-0 w-16 h-16 rounded-md overflow-hidden cursor-pointer border-2 border-[#c5a880] scale-105 opacity-100 transition-all duration-300';
      // Thumbnail'i görünür alana kaydır
      thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      thumb.className = 'flex-shrink-0 w-16 h-16 rounded-md overflow-hidden cursor-pointer border-2 border-transparent opacity-40 hover:opacity-75 transition-all duration-300';
    }
  });
}

/**
 * NETLIFY FORMS DİNAMİK AJAX GÖNDERİMİ (SAYFAYI YENİLEMEDEN)
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusContainer = document.getElementById('form-status');

  if (!form || !statusContainer) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Durumu yükleniyor olarak güncelle
    statusContainer.innerHTML = `
      <div class="flex items-center gap-3 text-[#c5a880]">
        <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.14 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Mesajınız gönderiliyor, lütfen bekleyin...</span>
      </div>
    `;
    statusContainer.classList.remove('hidden');

    const formData = new FormData(form);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });

      if (response.ok) {
        // Başarı Mesajı
        statusContainer.innerHTML = `
          <div class="flex items-center gap-3 text-green-400 bg-green-500/10 border border-green-500/20 p-4 rounded-lg w-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p class="font-semibold">Mesajınız Alındı!</p>
              <p class="text-sm text-green-400/80">Sercan Kahraman sizinle en kısa sürede iletişime geçecektir.</p>
            </div>
          </div>
        `;
        form.reset(); // Formu sıfırla
      } else {
        throw new Error('Form gönderme başarısız.');
      }
    } catch (error) {
      // Hata Mesajı
      statusContainer.innerHTML = `
        <div class="flex items-center gap-3 text-red-400 bg-red-500/10 border border-red-500/20 p-4 rounded-lg w-full">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p class="font-semibold">Bir Hata Oluştu</p>
            <p class="text-sm text-red-400/80">Lütfen daha sonra tekrar deneyin veya doğrudan e-posta/telefon ile iletişime geçin.</p>
          </div>
        </div>
      `;
    }
  });
}
