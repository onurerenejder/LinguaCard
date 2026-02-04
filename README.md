# 📚 LinguaCard - Kelime Öğrenme Uygulaması

Modern, responsive ve kullanıcı dostu bir İngilizce-Türkçe kelime öğrenme uygulaması. React, Node.js ve Firebase ile geliştirilmiştir.

![LinguaCard](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![Firebase](https://img.shields.io/badge/Firebase-Firestore-orange) ![License](https://img.shields.io/badge/License-ISC-blue)

## ✨ Özellikler

### 🎯 Temel Özellikler
- **Kelime Yönetimi**: İngilizce-Türkçe kelime çiftleri ekleme, düzenleme ve silme
- **Flashcard Öğrenme Sistemi**: 3D flip animasyonlu interaktif kartlar
- **İlerleme Takibi**: Öğrenilen kelimeleri görüntüleme ve istatistikler
- **Not Defteri**: Dil bilgisi kuralları ve konu notları için CRUD işlemleri

### 🚀 Gelişmiş Özellikler
- **Kelime Düzenleme**: Eklenen kelimeleri düzenleme
- **Geri Alma**: Öğrenildi olarak işaretlenen kelimeleri tekrar öğrenilecek olarak işaretleme
- **Karanlık Mod**: Sistem tercihine göre otomatik geçiş yapan tema
- **Kategori Sistemi**: Kelimeleri kategorilere göre organize etme ve filtreleme
- **Toplu İşlemler**: Birden fazla kelimeyi seçip toplu silme veya durum değiştirme
- **Dışa/İçe Aktarma**: Kelimeleri JSON veya CSV formatında dışa/içe aktarma
- **Sesli Telaffuz**: Web Speech API ile İngilizce ve Türkçe kelimelerin telaffuzunu dinleme
- **Gelişmiş İstatistikler**: Haftalık/aylık ilerleme ve kategori bazlı istatistikler

### 🎨 UI/UX Özellikleri
- **Tam Responsive**: Mobil, tablet ve desktop uyumlu tasarım
- **Modern Animasyonlar**: Framer Motion ile akıcı geçişler
- **Toast Bildirimleri**: Kullanıcı geri bildirimleri için bildirimler
- **Temiz Arayüz**: Minimal ve kullanıcı dostu tasarım

## 🛠️ Teknoloji Stack'i

### Frontend
- **React 18** (Vite)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animasyonlar)
- **React Router DOM** (Routing)
- **Axios** (HTTP Client)

### Backend
- **Node.js** (Runtime)
- **Express.js** (Web Framework)
- **Firebase Admin SDK** (Backend Firebase)
- **Firebase Firestore** (NoSQL Database)

## 📁 Proje Yapısı

```
ingilizce_app/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── config/         # Firebase yapılandırması
│   │   ├── controllers/    # HTTP request handlers
│   │   ├── services/       # İş mantığı katmanı
│   │   ├── routes/         # API route tanımları
│   │   ├── middleware/    # Error handling middleware
│   │   └── server.js       # Express server
│   ├── .env.example        # Environment değişkenleri örneği
│   ├── package.json
│   └── README_FIREBASE.md  # Firebase kurulum rehberi
│
├── frontend/               # React uygulaması
│   ├── src/
│   │   ├── components/    # React bileşenleri
│   │   │   ├── common/    # Ortak bileşenler
│   │   │   ├── vocabulary/ # Kelime bileşenleri
│   │   │   └── notebook/  # Not defteri bileşenleri
│   │   ├── pages/         # Sayfa bileşenleri
│   │   ├── hooks/        # Custom React hooks
│   │   ├── services/     # API servisleri
│   │   ├── contexts/     # React Context API
│   │   └── utils/        # Yardımcı fonksiyonlar
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── README.md              # Bu dosya
├── SETUP_GUIDE.md        # Detaylı kurulum rehberi
├── PROJECT_STRUCTURE.md   # Proje yapısı detayları
└── DATABASE_SCHEMA.md    # Veritabanı şeması
```

## 🚀 Kurulum

### Gereksinimler

- **Node.js** v18 veya üzeri
- **npm** veya **yarn**
- **Firebase** projesi (Firestore etkin)

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/kullanici-adi/ingilizce_app.git
cd ingilizce_app
```

### 2. Backend Kurulumu

```bash
cd backend
npm install
```

#### Firebase Yapılandırması

1. Firebase Console'a gidin: https://console.firebase.google.com/
2. Yeni bir proje oluşturun veya mevcut projeyi seçin
3. **Project Settings** → **Service Accounts** bölümüne gidin
4. **Generate New Private Key** butonuna tıklayın
5. İndirilen JSON dosyasını kullanarak `.env` dosyası oluşturun:

```bash
cp .env.example .env
```

6. `.env` dosyasını düzenleyin ve Firebase bilgilerinizi ekleyin:

```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PROJECT_NUMBER=your-project-number
FIREBASE_PROJECT_NAME=your-project-name
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/...

PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Alternatif:** JSON dosyasını direkt kullanmak için:

```env
SERVICE_ACCOUNT_PATH=./path/to/your-service-account.json
```

Detaylı kurulum için `backend/README_FIREBASE.md` dosyasına bakın.

#### Backend'i Başlatın

```bash
npm run dev
```

Backend `http://localhost:5000` adresinde çalışacak.

### 3. Frontend Kurulumu

```bash
cd ../frontend
npm install
```

#### Environment Değişkenleri (Opsiyonel)

```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin:

```env
VITE_API_URL=http://localhost:5000/api
```

#### Frontend'i Başlatın

```bash
npm run dev
```

Frontend `http://localhost:5173` adresinde çalışacak.

## 📖 Kullanım

### Kelime Ekleme
1. **Kelimeler** sayfasına gidin
2. **+ Yeni Kelime Ekle** butonuna tıklayın
3. İngilizce kelime ve Türkçe anlamını girin
4. (Opsiyonel) Kategori ekleyin
5. **Kelime Ekle** butonuna tıklayın

### Öğrenme Modu
1. **Öğrenme** sayfasına gidin
2. Flashcard'a tıklayarak kelimenin anlamını görün
3. **Öğrenildi İşaretle** butonuna tıklayın
4. Sonraki kelimeye geçin

### Not Defteri
1. **Notlar** sayfasına gidin
2. **+ Yeni Not Ekle** butonuna tıklayın
3. Başlık, içerik ve (opsiyonel) kategori girin
4. Notu kaydedin

### Dışa Aktarma
1. **Kelimeler** sayfasına gidin
2. **📥 Dışa Aktar** butonuna tıklayın
3. JSON veya CSV formatını seçin
4. Dosya otomatik olarak indirilecek

### İçe Aktarma
1. **Kelimeler** sayfasına gidin
2. **📤 İçe Aktar** butonuna tıklayın
3. JSON veya CSV dosyasını seçin
4. Kelimeler otomatik olarak yüklenecek

## 📊 Veritabanı Şeması

### `words` Collection
```javascript
{
  id: string,
  englishWord: string,
  turkishMeaning: string,
  status: 'learned' | 'unlearned',
  category: string,
  createdAt: Timestamp,
  learnedAt: Timestamp | null,
  userId: string
}
```

### `notes` Collection
```javascript
{
  id: string,
  title: string,
  content: string,
  topic: string,
  createdAt: Timestamp,
  updatedAt: Timestamp,
  userId: string
}
```

Detaylı şema için `DATABASE_SCHEMA.md` dosyasına bakın.

## 🔌 API Endpoints

### Kelimeler
- `GET /api/words` - Tüm kelimeleri getir
- `GET /api/words/unlearned` - Öğrenilmemiş kelimeleri getir
- `GET /api/words/learned` - Öğrenilen kelimeleri getir
- `GET /api/words/statistics` - İstatistikleri getir
- `GET /api/words/export?format=json|csv` - Kelimeleri dışa aktar
- `POST /api/words` - Yeni kelime ekle
- `POST /api/words/bulk-update` - Toplu güncelleme
- `POST /api/words/bulk-delete` - Toplu silme
- `POST /api/words/import` - Kelimeleri içe aktar
- `PATCH /api/words/:id` - Kelimeyi güncelle
- `PATCH /api/words/:id/learn` - Kelimeyi öğrenildi olarak işaretle
- `PATCH /api/words/:id/unlearn` - Kelimeyi öğrenilecek olarak işaretle
- `DELETE /api/words/:id` - Kelimeyi sil

### Notlar
- `GET /api/notes` - Tüm notları getir
- `GET /api/notes/:id` - Tek bir notu getir
- `POST /api/notes` - Yeni not ekle
- `PUT /api/notes/:id` - Notu güncelle
- `DELETE /api/notes/:id` - Notu sil

## 🏗️ Mimari

### Backend
- **Service Layer**: İş mantığı HTTP işlemlerinden ayrılmış
- **Controller Layer**: HTTP isteklerini/yanıtlarını yönetir
- **Route Layer**: API endpoint'lerini tanımlar
- **Middleware**: Hata yönetimi ve CORS

### Frontend
- **Service Layer**: API çağrıları bileşenlerden ayrılmış
- **Custom Hooks**: Yeniden kullanılabilir state yönetimi
- **Component Architecture**: Modüler, yeniden kullanılabilir bileşenler
- **Context API**: Toast bildirimleri ve tema yönetimi

## 🎨 Tasarım Sistemi

### Renk Paleti
- **Primary**: Deep Indigo (#4F46E5)
- **Success**: Mint Green (#10B981)
- **Background**: Soft White (#FFFFFF, #F9FAFB)
- **Text**: Dark Gray (#111827, #6B7280)

### Bileşenler
- Card-based layouts
- Subtle shadows
- Smooth animations (Framer Motion)
- Responsive design (Mobile-first)

## 🔒 Güvenlik Notları

- Şu anda MVP için `userId: "default"` kullanılıyor
- Yapı Firebase Auth entegrasyonu için hazır
- Production için Firestore security rules yapılandırılmalı
- `.env` dosyaları asla commit edilmemeli

## 📦 Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🤝 Katkıda Bulunma

Bu proje Clean Code prensiplerini takip eder:
- **SOLID** prensipleri
- **DRY** (Don't Repeat Yourself)
- Açıklayıcı isimlendirme
- Modüler mimari
- Separation of concerns

## 📝 Lisans

ISC

## 🙏 Teşekkürler

Modern web teknolojileri ve en iyi pratiklerle geliştirilmiştir.

## 📞 İletişim

Sorularınız için issue açabilirsiniz.

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!
