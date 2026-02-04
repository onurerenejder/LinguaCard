# 🚀 Hızlı Başlangıç - Firebase Kurulumu

## Adım 1: Firebase Service Account JSON Dosyasını İndirin

1. [Firebase Console](https://console.firebase.google.com/) açın
2. Projenizi seçin: **english** (english-ee6ef)
3. Sol menüden **⚙️ Project Settings** tıklayın
4. Üstteki **Service Accounts** sekmesine gidin
5. **"Generate new private key"** butonuna tıklayın
6. İndirilen JSON dosyasını `backend/` klasörüne kopyalayın
   - Örnek dosya adı: `english-ee6ef-firebase-adminsdk-xxxxx.json`

## Adım 2: .env Dosyasını Güncelleyin

### Yöntem A: JSON Dosyasını Direkt Kullan (ÖNERİLEN - En Kolay)

1. İndirdiğiniz JSON dosyasını `backend/` klasörüne kopyalayın
2. `backend/.env` dosyasını açın
3. Şu satırı bulun:
   ```
   # SERVICE_ACCOUNT_PATH=./english-ee6ef-firebase-adminsdk-xxxxx.json
   ```
4. `#` işaretini kaldırın ve dosya adını güncelleyin:
   ```
   SERVICE_ACCOUNT_PATH=./english-ee6ef-firebase-adminsdk-xxxxx.json
   ```
5. Kaydedin

### Yöntem B: Otomatik Dönüştürme Script'i Kullan

1. İndirdiğiniz JSON dosyasının yolunu kopyalayın
2. Terminal'de şu komutu çalıştırın:
   ```powershell
   node scripts/convert-json-to-env.js "C:\Users\ACER\Downloads\english-ee6ef-firebase-adminsdk-xxxxx.json"
   ```
   (Dosya yolunu kendi yolunuzla değiştirin)
3. Script otomatik olarak `.env` dosyasını güncelleyecek

## Adım 3: Sunucuyu Başlatın

```powershell
npm run dev
```

✅ Başarılı olursa şu mesajı göreceksiniz:
```
✅ Firebase Admin SDK initialized successfully
🚀 Server running on http://localhost:5000
```

## Sorun Giderme

**Hata: "Private key is not configured"**
- JSON dosyasını indirdiğinizden emin olun
- `SERVICE_ACCOUNT_PATH` değerinin doğru olduğundan emin olun
- Dosya yolunun `backend/` klasörüne göre doğru olduğundan emin olun

**Hata: "Failed to read service account JSON file"**
- Dosya yolunu kontrol edin
- Dosya adında Türkçe karakter olmamalı
- Dosyanın `backend/` klasöründe olduğundan emin olun

**Hala sorun mu var?**
- `backend/FIREBASE_SETUP.md` dosyasına bakın
- JSON dosyasını tekrar indirmeyi deneyin
