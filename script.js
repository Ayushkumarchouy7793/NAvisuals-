
  // Intro overlay
  var intro = document.getElementById('intro');
  setTimeout(function(){ intro.classList.add('hide'); }, 2150);
  intro.addEventListener('click', function(){ intro.classList.add('hide'); });
  // Scroll progress
  var bar = document.getElementById('progress');
  addEventListener('scroll', function(){
    var h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  }, {passive:true});
  // Reveal on scroll
  var els = document.querySelectorAll('section .sec-label, section h2, .sec-sub, .work-card, .step, .service, .member, .faq details, .final, .stat');
  els.forEach(function(el, i){ el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12});
  els.forEach(function(el){ io.observe(el); });
  // Count-up stats
  document.querySelectorAll('.stat strong').forEach(function(el){
    var text = el.textContent, num = parseInt(text.replace(/[^0-9]/g,''), 10);
    if (!num) return;
    var suffix = text.replace(/[0-9,]/g,''), start = null;
    var tick = function(t){
      if (!start) start = t;
      var p = Math.min((t - start) / 1600, 1);
      el.textContent = Math.round(num * (1 - Math.pow(1-p, 3))).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    setTimeout(function(){ requestAnimationFrame(tick); }, 900);
  });
  // Drag to scroll work row
  var row = document.querySelector('.work-row'), down=false, startX=0, startL=0;
  if (row) {
    row.addEventListener('pointerdown', function(e){ down=true; startX=e.clientX; startL=row.scrollLeft; });
    addEventListener('pointermove', function(e){ if (down) row.scrollLeft = startL - (e.clientX - startX); });
    addEventListener('pointerup', function(){ down=false; });
  }


  (function(){
    var count = document.querySelector('.intro-count');
    if (!count) return;
    var start = null;
    var tick = function(t){
      if (!start) start = t;
      var p = Math.min((t - start) / 1600, 1);
      count.textContent = Math.round(p * 100) + '%';
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })();


  // Hero headline: word-by-word reveal after intro
  (function(){
    var h1 = document.querySelector('.hero h1');
    if (h1) {
      var walk = function(node){
        Array.prototype.slice.call(node.childNodes).forEach(function(child){
          if (child.nodeType === 3) {
            var frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function(part){
              if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
              var w = document.createElement('span'); w.className = 'word';
              var inner = document.createElement('span'); inner.textContent = part;
              w.appendChild(inner); frag.appendChild(w);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1) walk(child);
        });
      };
      walk(h1);
      h1.querySelectorAll('.word > span').forEach(function(s, i){ s.style.transitionDelay = (0.12 + i * 0.09) + 's'; });
    }
    var hero = document.querySelector('.hero');
    setTimeout(function(){ if (hero) hero.classList.add('ready'); }, 2100);
    var introEl = document.getElementById('intro');
    if (introEl) introEl.addEventListener('click', function(){ if (hero) hero.classList.add('ready'); });
    // Gentle 3D tilt on work cards (desktop pointer only)
    if (matchMedia('(hover:hover)').matches) {
      document.querySelectorAll('.work-card').forEach(function(card){
        card.addEventListener('pointermove', function(e){
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          card.style.transform = 'perspective(800px) rotateY(' + (x*8) + 'deg) rotateX(' + (-y*8) + 'deg) translateY(-6px)';
        });
        card.addEventListener('pointerleave', function(){ card.style.transform = ''; });
      });
    }
  })();


  // GSAP: scroll reveal, project hover, smooth transitions
  (function(){
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    // Scroll reveal (overrides CSS reveal with GSAP easing)
    gsap.utils.toArray('.reveal').forEach(function(el){
      gsap.fromTo(el, {y:44, opacity:0}, {
        y:0, opacity:1, duration:1, ease:'power3.out',
        scrollTrigger:{ trigger:el, start:'top 88%', once:true }
      });
    });
    // Section headings: slight parallax drift
    gsap.utils.toArray('section h2').forEach(function(h){
      gsap.fromTo(h, {y:26}, { y:0, ease:'none',
        scrollTrigger:{ trigger:h, start:'top 95%', end:'top 55%', scrub:1 } });
    });
    // Marquee: GSAP loop, slows on hover
    var track = document.querySelector('.marquee-track');
    if (track) {
      track.style.animation = 'none';
      var loop = gsap.to(track, { xPercent:-50, duration:20, ease:'none', repeat:-1 });
      track.parentElement.addEventListener('pointerenter', function(){ gsap.to(loop, {timeScale:.25, duration:.4}); });
      track.parentElement.addEventListener('pointerleave', function(){ gsap.to(loop, {timeScale:1, duration:.4}); });
    }
    // Project hover: GSAP tilt + lift
    if (matchMedia('(hover:hover)').matches) {
      document.querySelectorAll('.work-card').forEach(function(card){
        card.addEventListener('pointermove', function(e){
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          gsap.to(card, { rotateY:x*10, rotateX:-y*10, y:-8, transformPerspective:800, duration:.5, ease:'power2.out' });
        });
        card.addEventListener('pointerleave', function(){
          gsap.to(card, { rotateY:0, rotateX:0, y:0, duration:.7, ease:'elastic.out(1,.55)' });
        });
      });
      // Magnetic buttons
      document.querySelectorAll('.btn, .pill').forEach(function(btn){
        btn.addEventListener('pointermove', function(e){
          var r = btn.getBoundingClientRect();
          gsap.to(btn, { x:(e.clientX-r.left-r.width/2)*.18, y:(e.clientY-r.top-r.height/2)*.28, duration:.4, ease:'power2.out' });
        });
        btn.addEventListener('pointerleave', function(){ gsap.to(btn, { x:0, y:0, duration:.6, ease:'elastic.out(1,.4)' }); });
      });
    }
    // Hero stats counters with GSAP
    document.querySelectorAll('.stat strong').forEach(function(el){
      var num = parseInt(el.textContent.replace(/[^0-9]/g,''), 10);
      if (!num) return;
      var suffix = el.textContent.replace(/[0-9,]/g,''), obj = {v:0};
      gsap.to(obj, { v:num, duration:2, delay:2.4, ease:'power3.out', onUpdate:function(){
        el.textContent = Math.round(obj.v).toLocaleString('en-IN') + suffix;
      } });
    });
    // Giant wordmark reveal
    gsap.fromTo('.giant', {y:80, opacity:0, letterSpacing:'.08em'}, {y:0, opacity:1, letterSpacing:'-.03em', duration:1.3, delay:2.1, ease:'power4.out'});
    // Intro phones float
    gsap.to('.intro-phones .phone', { y:-10, duration:1.6, ease:'sine.inOut', yoyo:true, repeat:-1, stagger:.18 });
  })();
