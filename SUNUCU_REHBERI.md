# 🌐 Sunucu Kullanım Kılavuzu

## 📌 Geliştirme Sunucusu (Dev Server)

### ✅ Ne Zaman Kullanılır?
- **Kod geliştirirken** kullanılır
- **Öğrenme ve test** amaçlıdır
- Yerel bilgisayarınızda çalışır

### ⚠️ Özellikleri
- `npm run dev` ile başlatılır
- Terminal kapatılırsa durur
- Sadece **SİZİN BİLGİSAYARINIZDAN** erişilebilir
- Hızlı geliştirme için otomatik yenileme yapar
- Gerçek internetten erişilemez

### 🛑 Sunucuyu Durdurma
Terminalde:
```
Ctrl + C
```

Terminal penceresini kapatarak da durur.

---

## 🚀 Production Build (Gerçek Hosting)

### ✅ Ne Zaman Kullanılır?
- **Başkaları ile paylaşmak** istediğinizde
- **Gerçek web sitesi** olarak yayınlamak için
- **Internet'ten herkes erişsin** istediğinizde

### 🌍 Build ve Deploy Süreci

#### 1️⃣ Build Oluşturma
```bash
npm run build
```
Bu komut:
- Optimize edilmiş dosyalar oluşturur
- `dist/` klasörüne koyar
- Production için hazır hale getirir

#### 2️⃣ Lokalde Test Etme
```bash
npm run preview
```
Build'i yerel olarak test edersiniz.

#### 3️⃣ İnternete Yükleme (Deploy)

##### Seçenek 1: Vercel (Önerilen - ÜCRETSİZ)
1. https://vercel.com 'a gidin
2. GitHub ile kayıt olun
3. Projeyi yükleyin (drag & drop)
4. **5 dakikada online olur!**
5. Örnek: `https://sizin-proje.vercel.app`

##### Seçenek 2: Netlify (ÜCRETSİZ)
1. https://netlify.com 'a gidin
2. Projeyi sürükleyip bırakın
5. Örnek: `https://sizin-proje.netlify.app`

##### Seçenek 3: GitHub Pages (ÜCRETSİZ)
1. GitHub'a projenizi yükleyin
2. GitHub Pages ayarlarını yapın
3. Örnek: `https://kullaniciadi.github.io/debene`

---

## 📊 Karşılaştırma Tablosu

| Özellik | Dev Server | Production Build |
|---------|-----------|------------------|
| **Komut** | `npm run dev` | `npm run build` |
| **Kullanım** | Geliştirme | İnternete yükleme |
| **Hız** | Çok hızlı | Optimize edilmiş |
| **Dosya boyutu** | Büyük | Küçük |
| **Otomatik yenileme** | ✅ Var | ❌ Yok |
| **Kaynak kodu** | ✅ Görünür | ❌ Gizli |
| **İnternetten erişim** | ❌ Yok | ✅ Var |
| **7/24 online** | ❌ Yok | ✅ Vercel/Netlify ile |

---

## 🎯 Sizin Durumunuz

### Şu Anda:
- ✅ Dev server **çalışıyor**
- ✅ Yerel olarak kullanıyorsunuz
- ✅ Terminali kapatırsanız durur

### Eğer İnternete Yüklemek İsterseniz:

#### Adım 1: Build Oluşturun
```bash
npm run build
```

#### Adım 2: Vercel'e Yükleyin
1. https://vercel.com açın
2. "Add New" → "Project"
3. `dist` klasörünü sürükleyip bırakın
4. **Herkes erişebilir!**

---

## 💡 Özet

### Dev Sunucusu:
- Sadece **siz** kullanırsınız
- Kod değiştirirken test edersiniz
- Terminali kapatırsanız durur

### Production Build:
- **Herkes** kullanabilir
- İnternete yüklenir
- 7/24 online kalır (hosting ile)
- Gerçek web sitesi gibi çalışır

---

## 🚀 Hızlı Başlangıç - İnternete Yükleme

### Vercel ile (5 Dakika):

1. **Build oluştur:**
```bash
npm run build
```

2. **Vercel'e git:**
https://vercel.com

3. **Projeyi sürükle-bırak**
`dist` klasörünü sürükle

4. **Hazır!** URL'yi al ve paylaş

---

## ❓ Sık Sorulan Sorular

**S: Dev sunucusu her zaman çalışır mı?**
C: Hayır, terminali kapatırsanız durur.

**S: İnternette yayınlamadan kullanabilir miyim?**
C: Evet, sadece sizin bilgisayarınızdan erişilebilir.

**S: Başka insanlarla paylaşmak istersem?**
C: Production build yapıp Vercel'e yükleyin.

**S: Ücretsiz mi?**
C: Evet, Vercel ve Netlify tamamen ücretsiz!

**S: Her değişiklikte tekrar yüklemem gerekir mi?**
C: Evet, ama Vercel GitHub ile bağlanırsa otomatik günceller!

---

**📝 Not:** Şu anda dev sunucusu kullanıyorsunuz. Sadece sizin için çalışır. İnternete yüklemek isterseniz yukarıdaki adımları izleyin!

