/* Yveogo site v2 — sayfanın davranışı. Motor mantığı burada YOK: motor sunucuda çalışır,
   bu dosya sadece metni gönderir ve gelen sonucu (renk + genel öğüt) gösterir. */
{
const A = window.YVEOGO_AYAR || {}, ES = window.YVEOGO_ES || {}, ORN = window.YVEOGO_ORNEKLER || {};
const $ = id => document.getElementById(id);
/* Sayfanın kendi metni İngilizce (JS olmadan da okunur); İspanyolca dil.js içinde. */
const EN = {};
document.querySelectorAll('[data-i18n]').forEach(e => { EN[e.dataset.i18n] = e.innerHTML; });
document.querySelectorAll('[data-i18n-ph]').forEach(e => { EN[e.dataset.i18nPh] = e.placeholder; });

const R = {
 es: {
  k:"Parece riesgosa", s:"Cuidado", y:"No se vio nada raro", n:"No se pudo evaluar",
  kp:"Este texto tiene señales que suelen aparecer en ofertas fraudulentas. No es un juicio sobre nadie; siga los pasos de abajo.",
  sp:"Puede que algo no esté bien, o hay muy poca información para juzgar. Verifique la empresa usted mismo antes de postularse.",
  yp:"No vimos ningún problema destacado en este texto. Eso no significa que la oferta sea segura.",
  np:{"YETERSİZ BİLGİ":"No pudimos evaluar este texto. Esta herramienta solo revisa ofertas en inglés. Si su oferta está en inglés, péguela completa: título, sueldo, empresa y cómo postularse.",
      "DEĞERLENDİRİLEMEDİ":"Este texto no se pudo evaluar. Por ahora solo se pueden evaluar ofertas en inglés.",
      "":"Este texto no se pudo evaluar. Esta herramienta solo revisa ofertas en inglés. Si su oferta está en inglés, péguela completa e inténtelo de nuevo."},
  /* Sunucu öğüdü sadece {tr,en} verir; İspanyolcası burada sabit (sunucunun genel öğüdünün çevirisi, her renkte aynı). */
  ogut:"Este resultado no es una garantía. Antes de postularse, abra usted mismo la página de empleos de la empresa y busque allí el mismo trabajo. Si le piden un pago, dinero para equipo, identificación o datos bancarios antes de una oferta formal de empleo, no siga adelante.",
  unutma:"Recuerde", ne:"Qué hacer ahora",
  ornek:"Resultado de ejemplo (para una oferta inventada).",
  bos:"Primero pegue una oferta o un mensaje.",
  onz:"Vista previa: esta página todavía no está conectada al verificador en vivo. Elija el ejemplo.",
  hata:"No se pudo hacer la verificación en este momento. Su texto sigue aquí; inténtelo de nuevo en un rato.",
  cok:"Demasiados intentos. Espere un minuto e inténtelo de nuevo.",
  uzun:"El texto es demasiado largo. Pegue solo la oferta e inténtelo de nuevo.",
  bekle:"Verificando…", btn:"Verificar",
  adim:{
   k:["No envíe dinero, tarjetas de regalo, identificación ni datos bancarios.","Sin hacer clic en los enlaces de la oferta, abra el sitio web de la propia empresa y busque allí el mismo trabajo.","Si ya envió dinero o datos, vea <a href=\"#yardim\">estos pasos</a>."],
   s:["Busque el mismo trabajo en el sitio web de la empresa y en su página de empleos.","Verifique en el sitio web de la empresa que la dirección de contacto sea de ella.","Si le piden un pago, dinero para equipo o identificación antes de una oferta formal, deténgase."],
   y:["Aun así, confirme la empresa en su propio sitio web.","Nunca pague ni envíe su identificación antes de una oferta formal de empleo."],
   n:["Pegue la oferta completa e inténtelo de nuevo.","Antes de postularse, confirme la empresa en su propio sitio web."]
  },
  kaynak:o=>`Medición: ${tarih(o.tarih,'es')} · el verificador en línea · ${n(o.sahteSayi,'es')} ofertas de estafa (${o.acikSayi} claras, ${o.inceSayi} más sutiles) y ${n(o.temizSayi,'es')} honestas de prueba, escritas aparte a partir de tipos de estafa descritos por la FTC, el FBI y el BBB, y nunca usadas para ajustar el verificador. Salió verde en ${o.temizYesil} de las honestas y en ${o.sahteYesil} de las estafas. Las ofertas falsas reales más antiguas (EMSCAD, 2012–2014) a menudo copian palabra por palabra ofertas reales: de ${n(o.emscadSahte,'es')}, salió verde en ${o.emscadYesil}. De ${n(o.emscadDurust,'es')} ofertas honestas reales más antiguas, salió rojo por error en ${o.emscadDurustKirmizi}.`
 },
 en: {
  k:"Looks risky", s:"Be careful", y:"Nothing stood out", n:"Could not evaluate",
  kp:"This text has signs that often show up in scam listings. This is not a verdict on anyone; follow the steps below.",
  sp:"Something may be off, or there is too little to judge. Check the company yourself before you apply.",
  yp:"Nothing stood out in this text. This does not mean the listing is safe.",
  np:{"YETERSİZ BİLGİ":"We could not judge this text. This tool checks only listings in English. If your listing is in English, paste all of it: title, pay, company and how to apply.",
      "DEĞERLENDİRİLEMEDİ":"This text could not be evaluated. For now only listings in English can be evaluated.",
      "":"This text could not be evaluated. This tool checks only listings in English. If your listing is in English, paste all of it and try again."},
  unutma:"Remember", ne:"What to do now",
  ornek:"Example result (for an invented listing).",
  bos:"First paste a listing or a message.",
  onz:"Preview: this page is not connected to the live checker yet. Pick the example.",
  hata:"The check could not run right now. Your text is still here; please try again shortly.",
  cok:"Too many tries. Please wait a minute and try again.",
  uzun:"The text is too long. Paste only the listing itself and try again.",
  bekle:"Checking…", btn:"Check",
  adim:{
   k:["Do not send money, gift cards, ID or bank details.","Without clicking links in the listing, open the company’s own website and look for the same job there.","If you already sent money or details, see <a href=\"#yardim\">these steps</a>."],
   s:["Look for the same job on the company’s own website and careers page.","Check on the company’s own website that the contact address belongs to them.","If you are asked for a fee, equipment money or ID before a formal offer, stop."],
   y:["Still confirm the company on its own website.","Never pay money or send ID before a formal job offer."],
   n:["Paste the whole listing and try again.","Before you apply, confirm the company on its own website."]
  },
  kaynak:o=>`Measured: ${tarih(o.tarih,'en')} · the live checker · ${n(o.sahteSayi,'en')} scam (${o.acikSayi} clear, ${o.inceSayi} subtler) and ${n(o.temizSayi,'en')} honest test listings, written separately from scam types described by the FTC, FBI and BBB and never used to tune the checker. It showed green on ${o.temizYesil} of the honest listings and on ${o.sahteYesil} of the scams. Older real fake listings (EMSCAD, 2012–2014) often copy real ads word for word: of ${n(o.emscadSahte,'en')}, it showed green for ${o.emscadYesil}. Of ${n(o.emscadDurust,'en')} older real honest listings, it showed red by mistake for ${o.emscadDurustKirmizi}.`
 }
};
/* Dolandırıcının siteyi "deneme tahtası" yapmaması için (KARTAL kararı, 17 Ara 2026, "1. yol"):
   ekranda SADECE renk (risk seviyesi) ve sunucunun verdiği genel öğüt çıkar. Puan, kural adı, konu,
   eşleşen kelime ya da sayı GÖSTERİLMEZ. Sunucu cevabında başka alan gelse bile okunmaz. */
const ISARET = {
 k:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 22 20H2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4M12 17v.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 s:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v6M12 16v.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 y:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 n:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'
};

let dil = 'en', sonRapor = null, sonOrnek = false;
const kac = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const YER = {en:'en-US', es:'es-US'};
const n = (x,d) => Number(x).toLocaleString(YER[d] || 'en-US');
function tarih(s,d){ const [y,m,g] = String(s).split('-').map(Number); return new Date(y,m-1,g).toLocaleDateString(YER[d] || 'en-US',{day:'numeric',month:'long',year:'numeric'}); }

function dilKur(d){
 dil = d === 'es' ? 'es' : 'en';
 document.documentElement.lang = dil;
 const kaynak = dil === 'es' ? ES : EN;
 document.querySelectorAll('[data-i18n]').forEach(e => { const v = kaynak[e.dataset.i18n]; if (v != null) e.innerHTML = v; });
 document.querySelectorAll('[data-i18n-ph]').forEach(e => { const v = kaynak[e.dataset.i18nPh]; if (v != null) e.placeholder = v; });
 $('dil-en').setAttribute('aria-pressed', dil === 'en');
 $('dil-es').setAttribute('aria-pressed', dil === 'es');
 $('gonder').textContent = R[dil].btn;
 olcumKur();
 if (sonRapor) goster(sonRapor, sonOrnek, false);
 try { localStorage.setItem('yveogo-dil', dil); } catch (e) {}
}

function olcumKur(){
 const o = A.olcum; if (!o) return;
 $('o-yak').textContent = o.yakalama + '%';
 $('o-yan').textContent = o.yanlisUyari + '%';
 $('o-yak-c').style.width = o.yakalama + '%';
 $('o-yan-c').style.width = o.yanlisUyari + '%';
 if (o.ince != null && $('o-ince')) { $('o-ince').textContent = o.ince + '%'; $('o-ince-c').style.width = o.ince + '%'; }
 $('o-kaynak').textContent = R[dil].kaynak(o);
}

/* Canlı sunucunun (demo.yveogo.com/api/score) cevabı: { level:"green"|"amber"|"red"|"none", uyari:{tr,en}|null, band? }.
   band sadece level "none" iken gelir. Bu şekle uymayan her cevap hata sayılır; başka alanlar okunmaz.
   Sayfa Türkçe göstermez: EN'de sunucunun en öğüdü, ES'de R.es.ogut (sabit çeviri) çıkar. */
const SEVIYE = {green:'y', amber:'s', red:'k', none:'n'};
function uyarla(j){
 const b = j && typeof j === 'object' ? SEVIYE[j.level] : undefined;
 if (!b) throw new Error('beklenmeyen cevap');
 const u = j.uyari && typeof j.uyari === 'object' ? j.uyari : null;
 return {
  bant: b,
  uyari: u && typeof u.en === 'string' ? {en: u.en} : null,
  neden: b === 'n' && typeof j.band === 'string' ? j.band : ''
 };
}

function goster(r, ornek, odakla = true){
 sonRapor = r; sonOrnek = ornek;
 const T = R[dil], b = r.bant;
 const aciklama = b === 'n' ? (T.np[r.neden] || T.np['']) : T[b + 'p'];
 const ogut = r.uyari ? (dil === 'es' ? T.ogut : r.uyari.en) : '';
 $('sonuc').innerHTML =
  (ornek ? `<p class="onizleme-notu">${T.ornek}</p>` : '') +
  `<div class="karar ${b}"><h3 tabindex="-1" id="karar-b">${ISARET[b]}${T[b]}</h3><p>${kac(aciklama)}</p></div>` +
  (ogut ? `<div class="bolum"><h4>${T.unutma}</h4><p class="ogut">${kac(ogut)}</p></div>` : '') +
  `<div class="bolum"><h4>${T.ne}</h4><ol class="adimlar">${T.adim[b].map(x => `<li>${x}</li>`).join('')}</ol></div>`;
 if (odakla) { const h = $('karar-b'); if (h) h.focus(); }
}

function hataGoster(m){
 sonRapor = null;
 $('sonuc').innerHTML = `<div class="hata">${kac(m)}</div>`;
}

function sayacKur(){
 const t = $('ilan').value.length, s = $('sayac');
 s.textContent = n(t, dil) + ' / ' + n(8000, dil);
 s.classList.toggle('cok', t > 7600);
}

async function gonder(ev){
 ev.preventDefault();
 const metin = $('ilan').value.trim(), T = R[dil];
 if (!metin) { hataGoster(T.bos); $('ilan').focus(); return; }
 if (!A.apiAdresi) { hataGoster(T.onz); return; }
 const btn = $('gonder');
 btn.disabled = true; btn.textContent = T.bekle;
 try {
  const c = await fetch(A.apiAdresi, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({[A.metinAlani || 'text']: metin})});
  if (c.status === 429) { hataGoster(T.cok); return; }
  if (c.status === 413) { hataGoster(T.uzun); return; }
  if (!c.ok) throw new Error('http ' + c.status);
  goster(uyarla(await c.json()), false);
 } catch (e) {
  hataGoster(T.hata);
 } finally {
  btn.disabled = false; btn.textContent = R[dil].btn;
 }
}

/* Başlangıç */
$('form').addEventListener('submit', gonder);
$('ilan').addEventListener('input', sayacKur);
$('temizle').addEventListener('click', () => { $('ilan').value = ''; sonRapor = null; $('sonuc').innerHTML = ''; sayacKur(); $('ilan').focus(); });
$('dil-en').addEventListener('click', () => dilKur('en'));
$('dil-es').addEventListener('click', () => dilKur('es'));
document.querySelectorAll('[data-ornek]').forEach(b => b.addEventListener('click', () => {
 const o = ORN[b.dataset.ornek]; if (!o) return;
 $('ilan').value = o.metin; sayacKur(); goster(uyarla(o.rapor), true);
}));
if (!A.apiAdresi) $('onizleme-notu').hidden = false;
if (!Object.keys(ORN).length) document.querySelector('.ornekler').hidden = true;
let ilk = A.varsayilanDil;
try { ilk = localStorage.getItem('yveogo-dil') || ilk; } catch (e) {}
if (ilk !== 'en' && ilk !== 'es') ilk = (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
dilKur(ilk);
sayacKur();
}
