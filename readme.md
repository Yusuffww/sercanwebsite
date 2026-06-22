# Sercan Kahraman | Restorasyon & İç Mimarlık Portfolyosu

Bu proje, Netlify üzerinde yayınlanmaya uygun, modern, lüks ve estetik detaylarla harmanlanmış, bol animasyonlu bir **İç Mimarlık ve İnşaat Tek Sayfa (Single Page Application - SPA) Portfolyo** web sitesidir. 

**Canlı Önizleme (Slug):** `phenomenal-baklava-831333`

## 💎 Tasarım Dili ve Özellikler

- **Lüks Renk Paleti:** Derin obsidyen arka planlar (`#0c0c0e`), lüks sıcak altın/bronz detaylar (`#c5a880`) ve fırçalanmış pirinç tonları ile donatılmıştır.
- **Tipografi:** Başlıklarda görkemli lüks serif fontu **Cormorant Garamond**, gövde metinlerinde ise ultra-modern geometric sans-serif **Outfit** kullanılmıştır.
- **Bol Animasyonlu Yapı:** 
  - Sayfa açılışında kelime kelime/satır satır cinematic hero animasyonları.
  - Sayfayı aşağı kaydırdıkça devreye giren pürüzsüz **Scroll Reveal** (Intersection Observer) sistemi.
  - İstatistikler bölümünde sayfa içine kaydıkça tetiklenen **Count-Up Sayaç** animasyonları.
  - Özel yapım, gecikmeli takip eden altın halka **Custom Cursor** (Fare takipçisi).
- **Yumuşak Kaydırma (Smooth Scroll):** Tüm menü bağlantıları ve yönlendirme butonları yumuşak geçişli kaydırma desteğine sahiptir.
- **Kurala Uygun Tanıtım:** Kurucu ve İç Mimar Sercan Kahraman'ın fotoğrafının bulunmaması kuralına tam uyularak, sağ tarafa onun felsefesini yansıtan lüks bir monogram altın motto kartı entegre edilmiştir.
- **Gelişmiş Lightbox Galeri:** Proje kartlarına tıklandığında açılan, sonraki/önceki geçişli, klavye kısayollu (Yön Tuşları + ESC) ve alt kısımda dokunmatik kaydırılabilir resim küçük önizlemeleri (thumbnails) barındıran üst düzey galeri motoru.
- **Netlify Forms Desteği:** İletişim formu, Netlify Forms altyapısına tam uyumludur. AJAX tabanlı veri gönderimi sayesinde form gönderildiğinde sayfa yenilenmez; kullanıcıya pürüzsüz bir lüks yükleniyor ve başarı bildirimi sunulur.

## 🛠 Kullanılan Teknolojiler

- **HTML5:** Semantik ve erişilebilir sayfa yapısı.
- **Tailwind CSS (CDN):** Hızlı, responsive ve lüks tasarım sınıfları.
- **Vanilla JavaScript (ES6+):** Gelişmiş etkileşimler, sayaç animasyonları, modal yönetimi ve AJAX form işlemleri.
- **Google Fonts:** Cormorant Garamond ve Outfit yazı tipleri.
- **Netlify Forms:** Sunucusuz, güvenli form altyapısı ve spam bot koruması (Honeypot).

## 🎛 Kolay Yönetim Paneli (Manuel Kontrol)

Projelerin başlıkları, kategorileri ve en önemlisi **Kapak Resimleri** ile klasör içindeki tüm görseller tek bir yerden yönetilebilir. `/assets/js/app.js` dosyasının en üstünde yer alan `PROJECTS_CONFIG` nesnesi üzerinden dilediğiniz düzenlemeyi saniyeler içinde yapabilirsiniz:

```javascript
const PROJECTS_CONFIG = {
  "bahce-dekorasyon": {
    title: "Bahçe Dekorasyon",
    category: "Peyzaj & Dış Mekan Tasarımı",
    folder: "assets/projects/bahce-dekorasyon",
    cover: "assets/projects/bahce-dekorasyon/IMG-20260613-WA0018.jpg", // Kapak Görseli Buradan Kolayca Değiştirilir
    images: [
      "assets/projects/bahce-dekorasyon/DOSYA (104).JPG",
      // ... Diğer tüm resimler
    ]
  },
  // ... Diğer Projeler
}
```

## 🚀 Yerel Kurulum ve Çalıştırma

Projede herhangi bir derleme (build) veya NPM bağımlılık paketi kurmanıza gerek yoktur. Sadece statik dosyaları sunan bir yerel sunucu ile çalıştırabilirsiniz:

1. Projeyi bilgisayarınıza indirin.
2. Proje kök dizininde bir HTTP sunucusu başlatın (örneğin VS Code Live Server eklentisiyle).
3. Veya terminalinizde python yüklüyse:
   ```bash
   python -m http.server 8000
   ```
4. Tarayıcınızda `http://localhost:8000` adresine giderek sitenin lüks deneyimini yaşayın!
