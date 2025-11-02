# 🔍 Haber API'lerini Test Etme

## ✅ Console'u Kontrol Edin

Tarayıcıda F12 tuşuna basın ve Console sekmesine bakın. Şunları görmelisiniz:

### Eğer Çalışıyorsa:
```
✅ CryptoPanic başarıyla çekildi: 5 haber
📰 Toplam haber kaynağı: 5
✅ İşlenen haber sayısı: 5
```

### Eğer Çalışmıyorsa:
```
❌ CryptoPanic API not available: ...
⚠️ Hiçbir kaynaktan haber alınamadı
```

---

## 🚀 Hızlı Çözüm

Eğer hiçbir kaynaktan haber çekilemiyorsa, şu komutları console'da çalıştırın:

```javascript
fetch('https://cryptopanic.com/api/v1/posts/?auth_token=&currencies=BTC&filter=hot&public=true&kind=news')
  .then(r => r.json())
  .then(data => console.log('CryptoPanic:', data))
```

---

## 📱 Şu Anki Durum

1. **CryptoPanic API** - Çalışmalı (ücretsiz, API key gerektirmez)
2. **RSS Feed'ler** - CORS sorunları olabilir
3. **NewsAPI** - API key gerektirir

---

## 🔧 Çözüm

Eğer çalışmıyorsa:

1. Tarayıcı cache'ini temizleyin (Ctrl+Shift+R)
2. Sayfayı yenileyin
3. Console'da hata mesajlarını kontrol edin

CryptoPanic API normalde her zaman çalışır! 🎯

