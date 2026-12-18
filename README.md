# Staj ve İş İlanı Panosu

**Ad soyad:** Azra Yılmaz
**Site:** https://azrayillmaz12.github.io/webtek-ilan-panosu/

ISE-201 Web Teknolojileri dönem ödevi.

## Adımlar
- **Adım 0:** GitHub'da `webtek-ilan-panosu` deposunu açtım ve GitHub Pages ile yayınladım.
- **Adım 1:** `index.html` iskeletini header, nav, main (iki section) ve footer ile kurdum.
- **Adım 2:** Başvuru formunu HTML doğrulama öznitelikleriyle (required, type, pattern) yaptım; `form.js` gönderimde sayfayı yenilemeden "Başvurunuz alındı." yazıyor.
- **Adım 3:** `stil.css` içinde `--ton: 34` ve `--ana` renk değişkenlerini tanımladım.
- **Adım 4:** İlan kartlarını `repeat(auto-fit, minmax(280px, 1fr))` ile duyarlı bir ızgaraya dizdim.
- **Adım 5:** `app.js` içindeki iki boşluğu doldurdum, `ilanlar.json`'a 9 ve 10 numaralı iki ilan ekledim.
- **Adım 6:** Alan seçimi ve arama kutusunu birlikte çalışacak şekilde ekledim.
- **Adım 7:** "Listeme ekle / çıkar" düğmesini olay delegasyonuyla yaptım; liste `localStorage`'da `basvuracaklarim` anahtarında saklanıyor.
- **Adım 8:** Veri getirme kodunu `veri.js` modülüne taşıdım, `app.js` bunu `import` ediyor.

## Yapay zekâ kullanımı
Kodun ilk hâlini Claude ile hazırladım. Kodu adım adım yazıp ne yaptığını anlamaya çalıştım; DevTools "Deneyin" adımlarını kendim yaptım.