# MEB 12. Sınıf TYT–AYT Matematik Hazırbulunuşluk Sınavı, A4 PDF Karne ve Google E-Tablolar Sistemi

12. sınıfa gelmiş bir öğrencinin **TYT ve AYT Matematik** sınavlarında başarılı olabilmesi için **9., 10. ve 11. sınıf MEB Matematik müfredatındaki** tam ve eksik kazanımlarını tespit eden interaktif sınav uygulaması.

## Temel Özellikler
- **18 MEB Kazanımı × 4 Soru = 72 Özgün Soru (A–E):** 9. sınıf (24 soru · TYT temeli), 10. sınıf (24 soru · TYT–AYT geçiş) ve 11. sınıf (24 soru · AYT omurgası).
- **%75 Başarı Eşiği Kuralı:** Her kazanım 4 soruyla ölçülür. En az **3/4 (%75)** doğru yapılan kazanımlar **TAM (Gerçekleşti)**, %50 ve altı kazanımlar **EKSİK** olarak sınıflandırılır.
- **Sınav Modları:** Tam Tarama (72 soru) veya tek sınıf taramaları (9., 10. ya da 11. sınıf · 24 soru).
- **3 Sayfalık A4 Yazdırılabilir PDF Karne:**
  1. **Sayfa 1:** Öğrenci ve okul bilgileri, ÖSYM net puanı, sınıf/TYT-AYT başarı grafikleri ve 18 kazanımlık detaylı tablo.
  2. **Sayfa 2:** Tam ve eksik konular, 12. sınıf/AYT ön koşul risk analizi ve 4 haftalık kişiye özel telafi yol haritası.
  3. **Sayfa 3:** Öğrencinin verdiği tüm cevapların soru bazlı optik dökümü ve öğretmen/veli imza bloğu.
- **Google E-Tablolar Entegrasyonu:** Öğrenci sonuçları, 18 kazanım matrisi ve tüm soru bazlı cevaplar doğrudan Google E-Tabloya aktarılır.

## Bağlı Google E-Tablo
- **E-Tablo Linki:** https://docs.google.com/spreadsheets/d/174c3bAMAJxKgy1Ud6YA7vdpGGSyEY293OAgJuXlcnik/edit
- **Sekmeler:** `Ogrenci_Sonuclari`, `Kazanim_Matrisi`, `Soru_Bazli_Cevaplar`, `MEB_Kazanim_Haritasi`, `Sinif_Analizi`

## Kullanım
1. `index.html` dosyasını tarayıcıda doğrudan açın (`file://` ve tüm web sunucularıyla uyumludur).
2. Canlı veri kaydını etkinleştirmek için (tek seferlik 30 saniye):
   - Yukarıdaki Google E-Tablo linkini açın → **Uzantılar → Apps Script**.
   - `google-apps-script.gs` dosyasının içeriğini yapıştırıp kaydedin.
   - **Dağıt → Yeni dağıtım → Web uygulaması** (`Yürütme: Ben`, `Erişim: Herkes`) olarak yayınlayın.
   - Verilen `.../exec` URL'sini uygulamadaki **⚙️ E-Tablo & Öğretmen Paneli** içine kaydedin.
