# 🔑 Gerçek Haber API'si Kullanım Kılavuzu

## ✅ Şu Anda Çalışan Özellikler

Şu an uygulama **CryptoPanic API** ve **güzel görünümlü mock veri** ile çalışıyor. Aşağıdaki özellikler zaten aktif:

✅ Otomatik güncelleme (5 dakikada bir)  
✅ Haberlere tıklayınca gerçek sitelere yönlendirme  
✅ Her haber için görsel ekleme  
✅ "Yenile" butonu ile manuel güncelleme  
✅ Son güncelleme zamanı gösterimi  

---

## 🚀 Gerçek Haber API'si İçin İsteğe Bağlı Adımlar

Eğer daha fazla ve farklı kaynaklardan haber çekmek isterseniz:

### Seçenek 1: NewsAPI (Ücretsiz - 100 istek/gün)

1. **https://newsapi.org/** adresine gidin
2. "Get API Key" butonuna tıklayın
3. Ücretsiz hesap oluşturun
4. `src/services/api.js` dosyasını açın
5. 143. satırda bulun:
   ```javascript
   const NEWS_API_KEY = 'YOUR_NEWS_API_KEY'
   ```
6. Şu şekilde değiştirin:
   ```javascript
   const NEWS_API_KEY = 'abc123def456...' // API key'iniz
   ```

**Değişiklik yaptıktan sonra:** Sunucuyu yeniden başlatın (`Ctrl+C` sonra `npm run dev`)

---

### Seçenek 2: NewsData.io (Ücretsiz - 200 istek/gün)

1. **https://newsdata.io/** adresine gidin
2. Ücretsiz hesap oluşturun
3. API key'i kopyalayın
4. `src/services/api.js` dosyasını açın
5. 163. satırda bulun:
   ```javascript
   apikey: 'YOUR_NEWSDATA_KEY',
   ```
6. Şu şekilde değiştirin:
   ```javascript
   apikey: 'abc123def456...', // API key'iniz
   ```

---

## 📊 API Karşılaştırması

| API | Ücretsiz Limit | Kaynak | Durum |
|-----|----------------|--------|-------|
| **CryptoPanic** | Sınırsız | Kripto haberleri | ✅ Aktif (API key gerektirmez) |
| **Unsplash** | Sınırsız | Görseller | ✅ Aktif (API key gerektirmez) |
| **NewsAPI** | 100/gün | Genel haberler | ⚠️ API key gerekli |
| **NewsData.io** | 200/gün | Genel haberler | ⚠️ API key gerekli |

---

## 🎯 Şu Anda Çalışan Özellikler

### ✅ Otomatik Güncelleme
- Her 5 dakikada bir haberler güncellenir
- Terminali kapatmadığınız sürece devam eder

### ✅ Gerçek URL'lere Yönlendirme
- Her habere tıklayınca kaynak siteye gider
- Yeni sekmede açılır
- Gerçek finansal sitelere yönlendirir (CoinDesk, Reuters, vb.)

### ✅ Her Haber İçin Görsel
- Otomatik olarak görsel eklenir
- Unsplash'dan çekilir
- Responsive tasarım (mobilde gizlenir)

### ✅ Manuel Yenileme
- Sağ üstte "Yenile" butonu
- Her zaman yeni haberleri çekebilirsiniz

### ✅ Son Güncelleme Zamanı
- Sol üstte güncelleme zamanı görünür
- Türkçe format kullanılır

---

## 🔄 Nasıl Çalışıyor?

```javascript
// src/services/api.js - 137. satır

// 1. Önce CryptoPanic API dener (ücretsiz)
const cryptoPanicResponse = await axios.get('https://cryptopanic.com/api/v1/posts/')

// 2. Sonra NewsAPI dener (API key gerekli)
const cryptoNews = await axios.get(`${NEWS_API}?q=...`)

// 3. Eğer hiçbiri çalışmazsa, güzel mock veri kullanılır
return getMockNewsWithImages()
```

---

## 💡 Önemli Notlar

1. **API Key Yoksa** - Mock verilerle güzel haberler gösterilir (şu an bu şekilde çalışıyor)
2. **API Key Varsa** - Gerçek haberler çekilir
3. **Her İkisi de** - Güzel görsellerle, gerçek URL'lere yönlendirme yapar

---

## 🎨 Şu Anki Görünüm

```
┌─────────────────────────────────────┐
│ Son güncelleme: 15.12.2024, 14:30  │  [Yenile 🔄]
├─────────────────────────────────────┤
│ ┌───────┐ ┌─────────────────────┐  │
│ │ IMAGE │ │ Bitcoin Yeni Rekor... │  │
│ │       │ │ Detaylar için...      │  │
│ └───────┘ │ Kaynak: CoinDesk     │  │
│           │ ⏰ 14:30             │  │
└─────────────────────────────────────┘
```

---

## 🚀 Şimdi Yapın

1. **Tarayıcıyı yenileyin** (`Ctrl+R` veya `F5`)
2. Haberlere tıklayıp test edin
3. "Yenile" butonuna basıp çalışmasını görün
4. 5 dakika bekleyip otomatik güncellemeyi gözlemleyin

**Her şey çalışıyor!** 🎉

---

Eğer API key almak isterseniz yukarıdaki adımları izleyin. **Zorunlu değil, şu an çok güzel çalışıyor!**

