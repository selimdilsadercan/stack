---
description: Bir projeyi mevcut karar bankasına göre analiz edip rapor oluşturma
---
// turbo-all
1. En güncel karar listesini almak için toplama scriptini çalıştır: `python c:\Users\Lenovo\Desktop\stack\decisions\aggregate_decisions.py`
2. Tüm karar düğümlerini ve seçeneklerini içeren `c:\Users\Lenovo\Desktop\stack\decisions\catalog_summary.json` dosyasını oku.
3. Analiz edilecek projenin kod tabanını tara:
   - **GitHub Projesi ise:** Önce projeyi `c:\Users\Lenovo\Desktop\stack\clones\<proje_adi>` klasörüne klonla. Analizi yerel kopyası üzerinde gerçekleştir.
   - **Yerel Proje ise:** Mevcut dizin üzerinden devam et.
4. Her karar düğümü için:
   - Projedeki tercihi tespit et ve mevcut opsiyonlarla eşleştir.
   - Eğer projedeki tercih mevcut opsiyonlarda yoksa "Custom / New Option Found" olarak işaretle.
   - Eğer projenin o konuyla ilgili hiç bir tercihi/dosyası yoksa değeri `null` (N/A) olarak işaretle.
5. Bulguları `reports/` klasörü altında `<proje_adi>_analysis.md` olarak raporla.
6. Raporu şu hiyerarşide oluştur:
   - Önce Pillar'lara göre grupla (Infrastructure, Frontend, Backend, Intelligence, Developer Experience).
   - Her Pillar içinde önem derecesine (Core, Standard, Detail) göre sırala.
   - Karar Adı, Seçilen Opsiyon (veya Null) ve Önem derecesini içeren bir tablo kullan.
