/* Yveogo site v2 — AYARLAR. Canlıya alırken sadece bu dosya düzenlenir. */
window.YVEOGO_AYAR = {
  /* Kontrol isteğinin gideceği adres (canlı Worker yveogo-score-preview). BOŞ = önizleme modu (sadece örnek). */
  apiAdresi: "https://demo.yveogo.com/api/score",
  /* İstek gövdesinde metnin alan adı (Worker {text} bekler). */
  metinAlani: "text",
  /* Dil: "otomatik" (tarayıcı İspanyolca ise ES, değilse EN), "en" ya da "es". Türkçe yok (KARTAL kararı, 17 Ara 2026). */
  varsayilanDil: "otomatik",
  /* Sitede gösterilen ölçüm: CANLI denetleyicinin (Worker yveogo-score-preview) kendi kodu, 17 Ara 2026.
     Canlı motor hiç "yeşil" vermez (en iyi sonuç sarı), bu yüzden ölçüm "kırmızı" oranlarıdır.
     Test seti: v23 modern setler (290 dolandırıcılık: 170 açık + 120 ince; 290 dürüst). Motor değişirse yeniden ölçülür. */
  olcum: {
    yakalama: 41,      /* açık para/kimlik/sohbet uygulaması isteyen dolandırıcılıkta kırmızı yüzdesi (70/170) */
    ince: 6,           /* daha ince dolandırıcılıkta kırmızı yüzdesi (7/120) */
    yanlisUyari: 3,    /* dürüst ilanlarda yanlışlıkla kırmızı yüzdesi (10/290) */
    tarih: "2026-12-17",
    sahteSayi: 290,
    temizSayi: 290,
    emscadSahte: 606,  /* eski gerçek sahte ilanlar (EMSCAD dev) */
    emscadKirmizi: 1   /* bunlardan kırmızı çıkan */
  }
};
