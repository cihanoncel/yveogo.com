/* Yveogo site v2 — AYARLAR. Canlıya alırken sadece bu dosya düzenlenir. */
window.YVEOGO_AYAR = {
  /* Kontrol isteğinin gideceği adres (canlı Worker yveogo-score-preview). BOŞ = önizleme modu (sadece örnek). */
  apiAdresi: "https://demo.yveogo.com/api/score",
  /* İstek gövdesinde metnin alan adı (Worker {text} bekler). */
  metinAlani: "text",
  /* Dil: "otomatik" (tarayıcı İspanyolca ise ES, değilse EN), "en" ya da "es". Türkçe yok (KARTAL kararı, 17 Ara 2026). */
  varsayilanDil: "otomatik",
  /* Sitede gösterilen ölçüm: CANLI denetleyici motor v24b (Worker yveogo-score-preview), 17 Ara 2026.
     Kör set kor5 (ayrı yazılmış, motor bitene kadar mühürlü, SHA d7d9161d…9f56): 70 açık + 25 ince dolandırıcılık, 55 dürüst.
     EMSCAD kilitli sınav (260 eski gerçek sahte ilan) bir kez ölçüldü. Motor değişirse yeniden ölçülür. */
  olcum: {
    yakalama: 63,      /* açık para/kimlik/sohbet uygulaması isteyen dolandırıcılıkta kırmızı yüzdesi (44/70) */
    ince: 16,          /* daha ince dolandırıcılıkta kırmızı yüzdesi (4/25) */
    yanlisUyari: 5,    /* dürüst ilanlarda yanlışlıkla kırmızı yüzdesi (3/55 = %5,5) */
    tarih: "2026-12-17",
    sahteSayi: 95,
    temizSayi: 55,
    temizYesil: 14,    /* dürüst ilanlarda yeşil (14/55); dolandırıcılıkta yeşil 0/95 */
    emscadSahte: 260,  /* eski gerçek sahte ilanlar (EMSCAD kilitli sınav) */
    emscadKirmizi: 0,  /* bunlardan kırmızı çıkan */
    emscadYesil: 6     /* bunlardan yeşil çıkan */
  }
};
