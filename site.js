document.documentElement.className+=' js';
document.addEventListener('DOMContentLoaded',function(){
/* reveal on scroll */
(function(){
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
  els.forEach(function(e){io.observe(e);});
})();

/* ticker: duplicate content for a seamless loop */
(function(){
  var t=document.getElementById('tickerTrack');
  if(t){t.innerHTML+=t.innerHTML;}
})();

/* animated example scan */
(function(){
  var panel=document.getElementById('scanPanel'); if(!panel) return;
  var num=document.getElementById('scoreNum'), fill=document.getElementById('meterFill');
  var marks=panel.querySelectorAll('mark[data-f]'), items=panel.querySelectorAll('#findings li');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers=[];
  function later(fn,ms){timers.push(setTimeout(fn,ms));}
  function clearAll(){timers.forEach(clearTimeout);timers=[];}
  var ringFg=document.getElementById('ringFg');
  function setRing(v){ if(ringFg) ringFg.style.strokeDashoffset=String(213.6*(1-v/100)); }
  function countTo(target,dur){
    var start=100,t0=null;
    function step(ts){ if(!t0)t0=ts; var p=Math.min(1,(ts-t0)/dur);
      var v=Math.round(start+(target-start)*(1-Math.pow(1-p,3)));
      num.textContent=v; setRing(v); if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  function run(){
    clearAll();
    marks.forEach(function(m){m.classList.remove('lit');});
    items.forEach(function(li){li.classList.remove('show');});
    num.textContent='100'; setRing(100); fill.style.width='100%';
    if(reduce){ num.textContent='40'; setRing(40); fill.style.width='40%';
      marks.forEach(function(m){m.classList.add('lit');});
      items.forEach(function(li){li.classList.add('show');}); return; }
    later(function(){countTo(40,2100); fill.style.width='40%';},350);
    var order=[0,1,2,3,4];
    order.forEach(function(f,i){
      later(function(){
        marks.forEach(function(m){ if(+m.getAttribute('data-f')===f) m.classList.add('lit'); });
        items.forEach(function(li){ if(+li.getAttribute('data-f')===f) li.classList.add('show'); });
      }, 500+i*430);
    });
  }
  var started=false;
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting&&!started){started=true;run();io.disconnect();}});},{threshold:.3});
    io.observe(panel);
  } else { run(); }
  document.getElementById('replayBtn').addEventListener('click',function(){started=true;run();});
})();

/* side guide rotation — same sourced cards as the live page */
(function () {
  var root = document.getElementById('guide');
  if (!root) return;
  var ACC = ' · accessed 4 Dec 2026';
  var FTCJ = {n: 'U.S. FTC, “Job Scams”', u: 'https://consumer.ftc.gov/articles/job-scams'};
  var IC3 = {n: 'FBI IC3 alert I-060424', u: 'https://www.ic3.gov/PSA/2024/PSA240604'};
  var SPOT = {n: 'U.S. FTC data spotlight, Dec 2024', u: 'https://ftc.gov/news-events/data-visualizations/data-spotlight/2024/12/paying-get-paid-gamified-job-scams-drive-record-losses'};
  var TASK = {n: 'U.S. FTC consumer alert, Aug 2025', u: 'https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-and-avoid-task-scams'};
  var WALK = {n: 'U.S. FTC consumer alert, Mar 2024', u: 'https://consumer.ftc.gov/consumer-alerts/2024/03/influencers-spot-job-scam'};
  var PR = {n: 'U.S. FTC press release, Mar 2025', u: 'https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024'};
  var LEFT = [
    {l: 'Spot it', t: 'Honest employers will never ask you to <em>pay to get a job.</em>', s: [FTCJ]},
    {l: 'Spot it', t: 'Job offers arriving by <em>unexpected text or WhatsApp message</em> are a known scam pattern.', s: [SPOT]},
    {l: 'Spot it', t: 'A check you must partly send back is <em>a fake check scam.</em>', s: [FTCJ]},
    {l: 'Spot it', t: 'No honest company will pay you to <em>like things or give positive ratings</em> online.', s: [TASK]},
    {l: 'Spot it', t: 'A job asking you to <em>deposit money</em> to unlock earnings is a scam.', s: [SPOT, IC3]},
    {l: 'Spot it', t: 'Fake work-from-home jobs may require <em>cryptocurrency payments</em> to unlock work or earn more money.', s: [IC3]},
    {l: 'Spot it', t: 'If you cannot independently confirm that a job offer is genuine, <em>walk away.</em>', s: [WALK]},
    {l: 'Spot it', t: 'Federal or postal jobs <em>never require a fee</em> to apply.', s: [FTCJ]}
  ];
  var RIGHT = [
    {l: 'If it happens', t: 'Report the scam to the FTC at <em>ReportFraud.ftc.gov.</em>', s: [FTCJ]},
    {l: 'The numbers', t: 'Reported losses to job and employment agency scams grew from <em>$90 million in 2020</em> to <em>$501 million in 2024.</em>', s: [PR]},
    {l: 'If it happens', t: 'Report internet job scams to the FBI’s IC3 at <em>ic3.gov.</em>', s: [IC3]},
    {l: 'If it happens', t: 'Contact your payment provider, report the fraud, and <em>request a transaction reversal</em> if possible.', s: [FTCJ]},
    {l: 'The numbers', t: 'Reports of job and employment agency scams <em>tripled</em> between 2020 and 2024.', s: [PR]},
    {l: 'If it happens', t: 'Do not pay anyone who promises to <em>recover your lost cryptocurrency.</em>', s: [IC3]},
    {l: 'If it happens', t: 'Give IC3 any <em>transaction information</em> connected with the scam when you report.', s: [IC3]},
    {l: 'The numbers', t: 'Government imposter scams: <em>$789 million</em> reported lost in 2024, up $171 million from 2023.', s: [PR]},
    {l: 'If it happens', t: 'You can also report the scam to <em>your state attorney general.</em>', s: [FTCJ]},
    {l: 'If it happens', t: 'Do not send financial or personal information to <em>unsolicited job offer contacts.</em>', s: [IC3]},
    {l: 'The numbers', t: 'In 2024, consumers reported losing more to scams paid by <em>bank transfer or cryptocurrency</em> than by all other payment methods combined.', s: [PR]},
    {l: 'If it happens', t: 'Search the company name with <em>“scam,” “review,” or “complaint”</em> before accepting any offer.', s: [FTCJ]}
  ];
  var MIX = [];
  for (var k = 0; k < Math.max(LEFT.length, RIGHT.length); k++) {
    if (LEFT[k]) MIX.push(LEFT[k]);
    if (RIGHT[k]) MIX.push(RIGHT[k]);
  }
  var cols = [
    {el: root.querySelector('.g-left'), data: LEFT, i: 0},
    {el: root.querySelector('.g-right'), data: RIGHT, i: 0}
  ];
  var strip = document.querySelector('.hero-did');
  if (strip) cols.push({el: strip, data: MIX, i: 0});
  var INTERVAL = 9000, FADE = 900;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paused = reduce, hovered = false, timer = null;
  var pauseBtns = document.querySelectorAll('[data-pause]'), nextBtns = document.querySelectorAll('[data-next]');
  function srcHtml(list) {
    var parts = list.map(function (x) {
      return '<a href="' + x.u + '" target="_blank" rel="noopener noreferrer">' + x.n + '</a>';
    });
    return 'Source: ' + parts.join(' and ') + ACC;
  }
  function paint(c) {
    var d = c.data[c.i];
    c.el.querySelector('[data-label]').textContent = d.l;
    c.el.querySelector('[data-slot]').innerHTML =
      '<p class="g-text">' + d.t + '</p><p class="g-src">' + srcHtml(d.s) + '</p>';
  }
  function advance(c) {
    var slot = c.el.querySelector('[data-slot]');
    slot.classList.add('is-out');
    setTimeout(function () {
      c.i = (c.i + 1) % c.data.length;
      paint(c);
      slot.classList.remove('is-out');
    }, reduce ? 0 : FADE);
  }
  function tick() {
    if (paused || hovered || document.hidden) return;
    cols.forEach(function (c, n) { setTimeout(function () { advance(c); }, n * 1500); });
  }
  function start() { if (timer) clearInterval(timer); timer = setInterval(tick, INTERVAL); }
  function syncBtn() {
    Array.prototype.forEach.call(pauseBtns, function (b) {
      b.textContent = paused ? 'Play' : 'Pause';
      b.setAttribute('aria-pressed', paused ? 'true' : 'false');
    });
  }
  cols.forEach(function (c) {
    c.el.addEventListener('mouseenter', function () { hovered = true; });
    c.el.addEventListener('mouseleave', function () { hovered = false; });
    c.el.addEventListener('focusin', function () { hovered = true; });
    c.el.addEventListener('focusout', function () { hovered = false; });
  });
  Array.prototype.forEach.call(pauseBtns, function (b) { b.addEventListener('click', function () { paused = !paused; syncBtn(); }); });
  Array.prototype.forEach.call(nextBtns, function (b) { b.addEventListener('click', function () { cols.forEach(advance); }); });
  syncBtn();
  start();
})();
(function(){var w=document.querySelector('.logo .word');if(!w)return;var t=w.textContent;w.setAttribute('aria-label',t);w.innerHTML=t.split('').map(function(c,i){return '<span class="ltr" aria-hidden="true" style="--i:'+i+'">'+c+'</span>'}).join('')})();
});
