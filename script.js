
  // Intro overlay
  var intro = document.getElementById('intro');
  setTimeout(function(){ intro.classList.add('hide'); }, 2400);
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
