# Finansal Dashboard - Çalıştırma Kılavuzu

## 🚀 Hızlı Başlangıç

### Terminalde şu komutları sırayla çalıştırın:

```powershell
# 1. Bağımlılıkları yükle
npm install

# 2. Geliştirme sunucusunu başlat
npm run dev
```

### ✅ Beklenen Çıktı

Komutları çalıştırdığınızda terminalde şunu görmelisiniz:

```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
  ➜  press h + enter to show help
```

### 🌐 Tarayıcıda Açma

Terminal çıktısında görünen `http://localhost:5173/` adresini tarayıcınızda açın.

## ⚠️ Sorun Giderme

### Eğer "npm komut bulunamadı" hatası alıyorsanız:

Node.js kurulu değil. [Node.js'i buradan indirip kurun](https://nodejs.org/)

### Eğer port 5173 zaten kullanılıyor hatası alıyorsanız:

Vite otomatik olarak bir sonraki portu kullanır (5174, 5175 vb.)

### Sunucuyu Durdurma

Terminalde `Ctrl + C` tuşlarına basın

## 📱 Tarayıcıda Test Etme

1. **Dark Mode Toggle**: Sağ üstteki ay/güneş ikonuna tıklayın
2. **Responsive**: Tarayıcı penceresini küçültüp genişletin
3. **Auto-Refresh**: Veriler her 60 saniyede otomatik güncellenir
4. **News**: Haber kartlarına tıklayın

## 🔧 Production Build

```bash
npm run build
npm run preview
```

## 📊 Özellikler

✅ Anlık döviz kurları (USD, EUR, GBP, Altın)
✅ Kripto para fiyatları (Bitcoin, Ethereum, vb.)
✅ Finansal haberler
✅ Dark/Light mode geçişi
✅ Responsive tasarım
✅ Otomatik güncelleme (60 saniye)
✅ Loading ve error states

## 🎨 Temalar

- **Light Mode**: Açık gri arka plan
- **Dark Mode**: Koyu gri arka plan
- Tercih localStorage'de saklanır

## 📦 Kurulu Paketler

- react 18.2.0
- react-dom 18.2.0
- vite 5.0.8
- tailwindcss 3.3.6
- axios 1.6.0
- lucide-react 0.294.0

---

**Sorun mu yaşıyorsunuz?** Terminalde çalışan komutların çıktısını görebilir misiniz?

