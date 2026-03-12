---
description: Proje analizinden yeni mimari kararlar öğrenip bankayı genişletme
---
// turbo-all
1. Mevcut karar düğümlerini güncellemek için toplama scriptini çalıştır: `python c:\Users\Lenovo\Desktop\stack\decisions\aggregate_decisions.py`
2. Güncel durumu anlamak için `c:\Users\Lenovo\Desktop\stack\decisions\catalog_summary.json` dosyasını oku.
3. Hedef projeyi derinlemesine incele:
   - **GitHub Projesi ise:** Önce projeyi `c:\Users\Lenovo\Desktop\stack\clones\<proje_adi>` klasörüne klonla. Yerel dosyalar üzerinde (grep, find vb.) derin analiz yap.
   - **Yerel Proje ise:** Mevcut yolu (örn: `C:\Projeler\iklim`) kullan.
   - İnceleme odakları: kütüphaneler (package.json), klasör yapısı, özel servisler (worker/engine), güvenlik/auth yaklaşımları.
4. Mevcut kararlarda olmayan veya yeni bir seçenek (option) sunan durumları tespit et.
5. **[DUR]** Tespit ettiğin tüm yeni bulguları (yeni düğümler veya mevcut düğümlere yeni seçenekler) detaylı bir şekilde kullanıcıya chat üzerinden sun.
6. Kullanıcıdan "gel yazalım" veya onay gelene kadar dosya yazma işlemine başlama.
7. Onay geldikten sonra:
   - Yeni bir karar varsa, uygun pillar ve kategori altında yeni bir `.json` oluştur.
   - Mevcut bir karara yeni bir seçenek ekleniyorsa, ilgili `.json` dosyasını güncelle.
8. İşlem bittikten sonra scripti tekrar çalıştırarak `catalog_summary.json` dosyasını son haline getir.
9. Analiz edilen projeyi `c:\Users\Lenovo\Desktop\stack\decisions\enrichment_sources.json` dosyasına kaydet (isim, kaynak, tip, tarih ve en fazla 6 ana katkı/key contribution olacak şekilde).
