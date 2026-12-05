document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded",function(){

  // gentle reveal
  var io = new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  // the lens: every so often it drifts across the hero; words under it shrink away
  (function(){
    var hero=document.querySelector('.hero'), lens=document.getElementById('lens'), words=document.querySelectorAll('#ghost span');
    if(!hero||!lens) return;
    var start=null;
    function inspect(done){
      var marks=document.querySelectorAll('#sample mark');
      if(!marks.length||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){ done(); return; }
      var i=0;
      function next(){
        if(i>=marks.length){ lens.style.opacity=0; setTimeout(done,900); return; }
        var m=marks[i], r=m.getBoundingClientRect(), hb=hero.getBoundingClientRect();
        lens.style.transition='left 1s ease, top 1s ease, opacity .6s';
        lens.style.left=(r.left-hb.left+Math.min(r.width*0.5,150))+'px';
        lens.style.top=(r.top-hb.top+r.height/2)+'px';
        lens.style.opacity=1;
        setTimeout(function(){ m.classList.add('look'); }, 900);
        setTimeout(function(){ m.classList.remove('look'); i++; next(); }, 2900);
      }
      next();
    }
    function sweep(ts){
      if(!start) start=ts;
      var t=(ts-start)/1000, DUR=7;
      if(t>DUR){ start=null; lens.style.opacity=0; words.forEach(function(w){w.style.transform='';w.style.opacity='';}); inspect(function(){ lens.style.transition='opacity .6s'; lens.style.opacity=0; setTimeout(function(){requestAnimationFrame(sweep);}, 6000); }); return; }
      var W=hero.clientWidth, H=hero.clientHeight;
      var cx=W*(0.12+0.76*(t/DUR)), cy=H*(0.30+0.34*Math.sin(t*1.4));
      lens.style.left=cx+'px'; lens.style.top=cy+'px'; lens.style.opacity=(t<0.6||t>DUR-0.6)?0:1; lens.style.transition='opacity .6s';
      var hb=hero.getBoundingClientRect();
      words.forEach(function(w){
        var r=w.getBoundingClientRect(), wx=r.left-hb.left+r.width/2, wy=r.top-hb.top+r.height/2;
        var d=Math.hypot(wx-cx,wy-cy);
        if(d<95){ w.style.transform='scale(.3)'; w.style.opacity='.2'; } else { w.style.transform=''; w.style.opacity=''; }
      });
      requestAnimationFrame(sweep);
    }
    setTimeout(function(){requestAnimationFrame(sweep);}, 2500);
  })();

});
