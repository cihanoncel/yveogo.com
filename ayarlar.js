/* Yveogo site v2 — AYARLAR. Canlıya alırken sadece bu dosya düzenlenir. */
window.YVEOGO_AYAR = {
  /* Kontrol isteğinin gideceği adres (canlı Worker yveogo-score-preview). BOŞ = önizleme modu (sadece örnek). */
  apiAdresi: "https://demo.yveogo.com/api/score",
  /* İstek gövdesinde metnin alan adı (Worker {text} bekler). */
  metinAlani: "text",
  /* Dil: "otomatik" (tarayıcı İspanyolca ise ES, değilse EN), "en" ya da "es". Türkçe yok (KARTAL kararı, 17 Ara 2026). */
  varsayilanDil: "otomatik",
  /* Sitede gösterilen ölçüm. Motor her değiştiğinde yeni ölçümle güncellenir. */
  olcum: {
    yakalama: 70,      /* sahte ilanların yüzde kaçında uyarı verdi */
    yanlisUyari: 13,   /* temiz ilanların yüzde kaçında yanlışlıkla uyarı verdi */
    uzaktanYanlis: 29, /* uzaktan (remote) temiz ilanlarda yanlış uyarı yüzdesi */
    tarih: "2026-12-15",
    motor: "v22",
    sahteSayi: 606,
    temizSayi: 2000
  }
};
