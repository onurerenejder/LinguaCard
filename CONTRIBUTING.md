# Katkıda Bulunma Rehberi

LinguaCard projesine katkıda bulunmak istediğiniz için teşekkürler! 🎉

## 🚀 Başlangıç

1. Projeyi fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📝 Kod Standartları

### Genel Kurallar
- **Clean Code** prensiplerini takip edin
- **SOLID** prensiplerine uyun
- **DRY** (Don't Repeat Yourself) yaklaşımını benimseyin
- Açıklayıcı değişken ve fonksiyon isimleri kullanın

### JavaScript/React
- ES6+ özelliklerini kullanın
- Functional components tercih edin
- Custom hooks kullanarak logic'i component'lerden ayırın
- PropTypes veya TypeScript kullanın (gelecekte)

### Stil
- Tailwind CSS utility class'larını kullanın
- Responsive tasarım için mobile-first yaklaşımı benimseyin
- Animasyonlar için Framer Motion kullanın

### Commit Mesajları
- Açıklayıcı commit mesajları yazın
- Conventional Commits formatını takip edin:
  - `feat:` Yeni özellik
  - `fix:` Hata düzeltmesi
  - `docs:` Dokümantasyon
  - `style:` Formatting
  - `refactor:` Kod refactoring
  - `test:` Test ekleme
  - `chore:` Build process veya yardımcı araçlar

Örnek:
```
feat: Add dark mode toggle button
fix: Resolve date formatting issue in learned words list
docs: Update README with new features
```

## 🧪 Test Etme

Değişikliklerinizi test etmek için:

1. Backend'i başlatın: `cd backend && npm run dev`
2. Frontend'i başlatın: `cd frontend && npm run dev`
3. Tüm özelliklerin çalıştığını kontrol edin
4. Responsive tasarımı test edin (mobil, tablet, desktop)

## 📋 Pull Request Checklist

- [ ] Kod Clean Code prensiplerine uygun
- [ ] Responsive tasarım test edildi
- [ ] Dark mode desteği eklendi (eğer UI değişikliği varsa)
- [ ] Console'da hata yok
- [ ] Commit mesajları açıklayıcı
- [ ] README güncellendi (eğer gerekliyse)

## 🐛 Hata Bildirimi

Bir hata bulduysanız:

1. Issue açın
2. Hatanın açıklamasını yapın
3. Adımları listeleyin (reproduce etmek için)
4. Beklenen ve gerçek davranışı açıklayın
5. Ekran görüntüsü ekleyin (eğer varsa)

## 💡 Özellik Önerisi

Yeni bir özellik önermek için:

1. Issue açın ve "feature request" etiketi ekleyin
2. Özelliğin amacını açıklayın
3. Kullanım senaryosunu detaylandırın
4. Alternatif çözümleri düşünün

## ❓ Sorular

Sorularınız için issue açabilir veya discussion başlatabilirsiniz.

Teşekkürler! 🙏
