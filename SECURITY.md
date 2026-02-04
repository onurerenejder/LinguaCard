# Güvenlik Politikası

## 🛡️ Desteklenen Versiyonlar

Şu anda güvenlik güncellemeleri alan versiyonlar:

| Versiyon | Destekleniyor          |
| -------- | ---------------------- |
| 1.0.x    | :white_check_mark:     |
| < 1.0    | :x:                    |

## 🚨 Güvenlik Açığı Bildirimi

Bir güvenlik açığı bulduysanız, lütfen **public issue açmak yerine** doğrudan geliştiricilere e-posta gönderin.

### Bildirim Süreci

1. Güvenlik açığını detaylı bir şekilde açıklayın
2. Açığın nasıl tekrarlanabileceğini belirtin
3. Olası etkisini değerlendirin
4. Önerilen çözümü paylaşın (eğer varsa)

### Güvenlik Açığı Kategorileri

- **Kritik**: Kullanıcı verilerinin sızması, kimlik doğrulama bypass
- **Yüksek**: Veri manipülasyonu, yetkilendirme sorunları
- **Orta**: Bilgi sızıntısı, CSRF saldırıları
- **Düşük**: Güvenlik ayarları, öneriler

## 🔒 Güvenlik Önlemleri

### Geliştirme Ortamı
- `.env` dosyaları asla commit edilmemeli
- Firebase service account dosyaları `.gitignore`'da
- API anahtarları environment variables'da saklanmalı

### Production Ortamı
- Firestore Security Rules yapılandırılmalı
- CORS ayarları doğru yapılandırılmalı
- HTTPS kullanılmalı
- Rate limiting uygulanmalı

## 📋 Güvenlik Checklist

- [ ] `.env` dosyaları `.gitignore`'da
- [ ] Firebase credentials güvenli şekilde saklanıyor
- [ ] API endpoint'leri doğru şekilde korunuyor
- [ ] Input validation yapılıyor
- [ ] SQL injection koruması (NoSQL için uygun önlemler)
- [ ] XSS koruması
- [ ] CSRF koruması

## 🔄 Güvenlik Güncellemeleri

Güvenlik güncellemeleri düzenli olarak yapılacaktır. Önemli güvenlik yamaları için:

1. Yeni bir release oluşturulacak
2. CHANGELOG.md güncellenecek
3. Kullanıcılar bilgilendirilecek

## 📞 İletişim

Güvenlik sorunları için: [GitHub Issues](https://github.com/kullanici-adi/ingilizce_app/issues)

**Lütfen güvenlik açıklarını public issue olarak açmayın.**
