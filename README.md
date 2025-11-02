# 💰 Finansal Dashboard

Modern ve responsive finansal dashboard web uygulaması. Anlık döviz kurları, kripto para fiyatları ve finansal haberler.

## 🚀 Özellikler

### ✨ Canlı Finansal Veriler
- **Döviz Kurları**: USD/TL, EUR/TL, GBP/TL ve Altın fiyatları
- **Kripto Paralar**: Bitcoin, Ethereum ve diğer popüler kripto paralar
- Anlık fiyat takibi
- 24 saatlik değişim yüzdesi ve miktar gösterimi
- Yükselen değerler için yeşil, düşenler için kırmızı renk kodlaması
- Otomatik 60 saniyede bir güncelleme

### 📰 Güncel Haberler
- Ekonomi, finans ve kripto para haberleri
- Her haber için başlık, özet ve kaynak bilgisi
- Tarih ve saat bilgisi
- Haberlere tıklayınca kaynak siteye yönlendirme

### 🎨 Modern Tasarım
- **Dark Mode**: Açık/koyu tema geçişi
- **Glassmorphism**: Modern cam efekti tasarım
- **Gradient Efektler**: Profesyonel görünüm
- **Responsive**: Mobil uyumlu tasarım
- Yumuşak animasyonlar ve hover efektleri

### 🛠️ Teknik Özellikler
- React 18
- Vite - Hızlı geliştirme ortamı
- Tailwind CSS - Utility-first CSS framework
- Axios - HTTP istekleri
- Lucide React - Modern ikonlar
- Gerçek API entegrasyonu

## 📦 Kurulum

### Gereksinimler
- Node.js 16+ 
- npm veya yarn

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcınızda `http://localhost:5173` adresine gidin

4. Production build için:
```bash
npm run build
npm run preview
```

## 🎯 Kullanılan API'ler

- **CoinGecko API**: Kripto para fiyatları için
- **Exchange Rate API**: Döviz kurları için
- **News API**: Finansal haberler için (Mock data kullanılmıştır)

## 📱 Responsive Tasarım

- **Mobil**: < 768px - Tek sütun
- **Tablet**: 768px - 1024px - İki sütun
- **Desktop**: > 1024px - Üç-dört sütun

## 🎨 Tema Özellikleri

- Dark mode tercihi localStorage'de saklanır
- Yumuşak geçiş animasyonları
- Glassmorphism efektleri
- Hover efektleri ve transform animasyonları

## 📝 Notlar

- Veriler her 60 saniyede otomatik güncellenir
- Loading state'leri mevcuttur
- Hata yönetimi yapılmıştır
- Mock haber verisi kullanılmaktadır (gerçek API için API key gerekir)

## 🔧 Özelleştirme

Haber kaynağını değiştirmek için `src/services/api.js` dosyasında `fetchFinancialNews` fonksiyonunu güncelleyin:

```javascript
const NEWS_API_KEY = 'YOUR_API_KEY'
const response = await axios.get(
  `${NEWS_API}?q=finance&apiKey=${NEWS_API_KEY}`
)
```

## 📄 Lisans

MIT License

