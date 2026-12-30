{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.getElementById('heroPhone'), say = document.getElementById('say');
  const tour = document.getElementById('tourPhone');
  const steps = [...document.querySelectorAll('.steps article')];
  const nav = document.querySelector('.nav');
  const tinted = [['.tour', 'white'], ['.alert', 'night'], ['.faq', 'white']].map(([q, c]) => [document.querySelector(q), c]);
  // Only build the phones this layout shows.
  let demo = null, shown = 0;
  const build = () => {
    document.querySelectorAll('.phone[data-start]').forEach(p => { if (p.offsetParent && !p.dataset.on) { p.dataset.on = 1; p.parentElement.querySelector('.try').hidden = false; nudgeDemo(p, p.dataset.start); } });
    if (tour.offsetParent && !demo) { tour.parentElement.querySelector('.try').hidden = false; demo = nudgeDemo(tour, steps[shown].dataset.show); }
  };
  build(); addEventListener('resize', build);
  let words = [];
  if (!calm) {
    const text = say.textContent.split(' ');
    say.textContent = '';
    words = text.map(w => { const s = document.createElement('span'); s.textContent = w; say.append(s, ' '); return s; });
  }
  // Sections below the fold ease in once; without JavaScript they are simply there.
  if (!calm && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(all => all.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('risen'); e.target.classList.remove('rise'); seen.unobserve(e.target); }
    }), { threshold: .12 });
    document.querySelectorAll('.alert > *, .privacy > *, .faq > *, .end > *, .inline').forEach(e => {
      if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('rise'); seen.observe(e); }
    });
  }
  let queued = false;
  const draw = () => {
    queued = false;
    const h = innerHeight;
    if (!calm) {
      // The phone starts leaning back and stands up as you scroll.
      const p = Math.min(1, Math.max(0, scrollY / (h * .6)));
      hero.style.transform = `rotateX(${(1 - p) * 24}deg) scale(${.94 + p * .06})`;
      const r = say.getBoundingClientRect();
      const lit = (h * .85 - r.top) / (r.height + h * .3) * words.length;
      words.forEach((w, i) => w.classList.toggle('wait', i >= lit));
    }
    // The bar takes the colour of the section under it.
    const under = tinted.find(([s]) => { const r = s.getBoundingClientRect(); return r.top <= 28 && r.bottom > 28; });
    nav.className = 'nav ' + (under ? under[1] : '');
    let on = 0;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top < h * .5) on = i; });
    if (on !== shown) { shown = on; demo?.show(steps[on].dataset.show); }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  draw();
}
