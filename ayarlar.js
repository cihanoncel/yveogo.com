/* Yveogo site v2 — AYARLAR. Canlıya alırken sadece bu dosya düzenlenir. */
window.YVEOGO_AYAR = {
  /* Kontrol isteğinin gideceği adres (canlı Worker yveogo-score-preview). BOŞ = önizleme modu (sadece örnek). */
  apiAdresi: "https://demo.yveogo.com/api/score",
  /* İstek gövdesinde metnin alan adı (Worker {text} bekler). */
  metinAlani: "text",
  /* Dil: "otomatik" (tarayıcı İspanyolca ise ES, değilse EN), "en" ya da "es". Türkçe yok (KARTAL kararı, 17 Ara 2026). */
  varsayilanDil: "otomatik",
  /* Sitede gösterilen ölçüm: CANLI denetleyici motor v24d (Worker yveogo-score-preview), 17 Ara 2026.
     Kör set kor6 (ayrı yazılmış, motor dondurulana kadar mühürlü, SHA e922a440…a050): 70 açık + 40 ince dolandırıcılık, 70 dürüst.
     EMSCAD kilitli sınav (260 eski gerçek sahte ilan) bir kez ölçüldü. Motor değişirse yeniden ölçülür. */
  olcum: {
    yakalama: 79,      /* açık para/kimlik/sohbet uygulaması isteyen dolandırıcılıkta kırmızı yüzdesi (55/70 = %78,6) */
    ince: 15,          /* daha ince dolandırıcılıkta kırmızı yüzdesi (6/40) */
    yanlisUyari: 0,    /* dürüst ilanlarda yanlışlıkla kırmızı yüzdesi (0/70) */
    tarih: "2026-12-17",
    sahteSayi: 110,
    temizSayi: 70,
    temizYesil: 3,     /* dürüst ilanlarda yeşil (3/70); dolandırıcılıkta yeşil 0/110 */
    emscadSahte: 260,  /* eski gerçek sahte ilanlar (EMSCAD kilitli sınav) */
    emscadKirmizi: 4,  /* bunlardan kırmızı çıkan */
    emscadYesil: 6,    /* bunlardan yeşil çıkan */
    emscadDurust: 5104,      /* eski gerçek dürüst ilanlar (aynı sınav) */
    emscadDurustKirmizi: 21  /* bunlardan yanlışlıkla kırmızı çıkan (%0,4) */
  }
};
