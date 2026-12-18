/* Yveogo site v2 — AYARLAR. Canlıya alırken sadece bu dosya düzenlenir. */
window.YVEOGO_AYAR = {
  /* Kontrol isteğinin gideceği adres (canlı Worker yveogo-score-preview). BOŞ = önizleme modu (sadece örnek). */
  apiAdresi: "https://demo.yveogo.com/api/score",
  /* İstek gövdesinde metnin alan adı (Worker {text} bekler). */
  metinAlani: "text",
  /* Dil: "otomatik" (tarayıcı İspanyolca ise ES, değilse EN), "en" ya da "es". Türkçe yok (KARTAL kararı, 17 Ara 2026). */
  varsayilanDil: "otomatik",
  /* Sitede gösterilen ölçüm: denetleyici motor v26a (Worker yveogo-score-preview), 18 Ara 2026.
     Kilitli set kor12 (iki ayrı kör yazar, SHA 80db2347…6c1): 20 açık + 60 ince dolandırıcılık, 80 dürüst.
     kor12 hiçbir ayarda kullanılmadı; her sürüm için bir kez, yalnız toplam ölçüldü.
     EMSCAD kilitli sınav (260 eski gerçek sahte + 5104 dürüst) v26a için bir kez ölçüldü. Motor değişirse yeniden ölçülür. */
  olcum: {
    yakalama: 100,     /* açık para/kimlik/sohbet uygulaması isteyen dolandırıcılıkta kırmızı yüzdesi (20/20) */
    ince: 65,          /* daha ince dolandırıcılıkta kırmızı yüzdesi (39/60) */
    yanlisUyari: 4,    /* dürüst ilanlarda yanlışlıkla kırmızı yüzdesi (3/80 = %3,75) */
    tarih: "2026-12-18",
    sahteSayi: 80,
    acikSayi: 20,      /* bunlardan açık dolandırıcılık */
    inceSayi: 60,      /* bunlardan ince dolandırıcılık */
    temizSayi: 80,
    temizYesil: 44,    /* dürüst ilanlarda yeşil (44/80) */
    sahteYesil: 6,     /* dolandırıcılıkta yeşil (6/80) */
    emscadSahte: 260,  /* eski gerçek sahte ilanlar (EMSCAD kilitli sınav) */
    emscadYesil: 10,   /* bunlardan yeşil çıkan */
    emscadDurust: 5104,      /* eski gerçek dürüst ilanlar (aynı sınav) */
    emscadDurustKirmizi: 13  /* bunlardan yanlışlıkla kırmızı çıkan (%0,25) */
  }
};
