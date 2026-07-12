(() => {
  'use strict';
  const root = document.documentElement;
  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const qs = (s, p = document) => p.querySelector(s);
  const qsa = (s, p = document) => [...p.querySelectorAll(s)];

  // Apply the saved theme before the loader leaves, preventing a color flash between pages.
  const savedTheme = localStorage.getItem('peso-theme');
  if (savedTheme === 'light') root.classList.add('light-theme');
  const themeButton = qs('.theme-toggle');
  const syncThemeButton = () => {
    if (!themeButton) return;
    const light = root.classList.contains('light-theme');
    themeButton.innerHTML = `<i class="fa-solid ${light ? 'fa-moon' : 'fa-sun'}"></i><span>${light ? 'DARK' : 'LIGHT'}</span>`;
    themeButton.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} mode`);
    const themeMeta = qs('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = light ? '#f8f7f2' : '#07080b';
  };
  syncThemeButton();
  themeButton?.addEventListener('click', () => {
    root.classList.toggle('light-theme');
    localStorage.setItem('peso-theme', root.classList.contains('light-theme') ? 'light' : 'dark');
    syncThemeButton();
  });

  // Colorful brand preloader.
  const preloader = qs('.preloader');
  const progressBar = qs('.preloader-track i');
  const progressLabel = qs('.preloader-status em');
  if (preloader && progressBar && progressLabel) {
    let progress = 0;
    const timer = setInterval(() => {
      progress = Math.min(100, progress + Math.ceil(Math.random() * 15));
      progressBar.style.width = `${progress}%`;
      progressLabel.textContent = String(progress).padStart(2, '0');
      if (progress === 100) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add('done');
          qsa('.title-line i').forEach((line, index) => line.animate([
            { transform: 'translateY(115%) rotate(4deg)' }, { transform: 'translateY(0)' }
          ], { duration: 1050, delay: index * 100, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }));
        }, 180);
      }
    }, prefersReducedMotion ? 1 : 55);
  }

  // Bespoke pointer and context labels.
  const dot = qs('.cursor-dot');
  const ring = qs('.cursor-ring');
  if (dot && ring && !matchMedia('(pointer: coarse)').matches) {
    const label = qs('span', ring);
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
    const render = () => { rx += (mx-rx)*.14; ry += (my-ry)*.14; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(render); };
    render();
    qsa('[data-cursor]').forEach(item => {
      item.addEventListener('mouseenter', () => { ring.classList.add('context'); label.textContent = item.dataset.cursor; });
      item.addEventListener('mouseleave', () => ring.classList.remove('context'));
    });
  }

  if (!prefersReducedMotion) qsa('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => { const r=el.getBoundingClientRect(); el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.17}px,${(e.clientY-r.top-r.height/2)*.17}px)`; });
    el.addEventListener('mouseleave', () => { el.style.transform=''; });
  });

  // Shared navigation.
  const header = qs('.site-header');
  const menuButton = qs('.menu-toggle');
  const mobileMenu = qs('.mobile-menu');
  const setMenu = open => {
    if (!mobileMenu || !menuButton) return;
    document.body.classList.toggle('menu-open', open); mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open)); menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton?.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  qsa('.mobile-menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const onScroll = () => header?.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive:true }); onScroll();

  // Scroll reveals and statistics.
  const count = el => {
    if (el.dataset.animated) return; el.dataset.animated='true';
    const target=Number(el.dataset.count), suffix=el.dataset.suffix||'', start=performance.now();
    const tick=now=>{const p=Math.min((now-start)/1400,1);el.textContent=`${Math.floor(target*(1-Math.pow(1-p,4)))}${suffix}`;if(p<1)requestAnimationFrame(tick);}; requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return; entry.target.classList.add('visible');
    qsa('[data-count]',entry.target).forEach(count); if(entry.target.matches('[data-count]'))count(entry.target); observer.unobserve(entry.target);
  }), {threshold:.12});
  qsa('.reveal,[data-count]').forEach(el=>observer.observe(el));

  const meter=qs('.tech-meter i');
  qsa('.tech-row').forEach(row=>['mouseenter','focus'].forEach(type=>row.addEventListener(type,()=>{if(meter)meter.style.width=`${row.dataset.level}%`;})));

  // Unpublished project buttons stay honest; the Tridomx card uses a real anchor and opens live.
  const toast=qs('.toast'); let toastTimer;
  qsa('.project-meta button').forEach(button=>button.addEventListener('click',()=>{if(!toast)return;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);}));
  qs('#back-to-top')?.addEventListener('click',()=>scrollTo({top:0,behavior:prefersReducedMotion?'auto':'smooth'}));

  // Lightweight theme-aware star field.
  const canvas=qs('#universe-canvas');
  if (canvas) {
    const ctx=canvas.getContext('2d'); let particles=[];
    const resize=()=>{const d=Math.min(devicePixelRatio,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;canvas.style.width=`${innerWidth}px`;canvas.style.height=`${innerHeight}px`;ctx.setTransform(d,0,0,d,0,0);particles=Array.from({length:Math.min(80,Math.floor(innerWidth/16))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.2,s:Math.random()*.15+.03,a:Math.random()*.5+.12}));};
    const draw=()=>{ctx.clearRect(0,0,innerWidth,innerHeight);const light=root.classList.contains('light-theme');particles.forEach(p=>{p.y-=p.s;if(p.y<0){p.y=innerHeight;p.x=Math.random()*innerWidth;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=light?`rgba(0,0,0,${p.a})`:`rgba(220,255,165,${p.a})`;ctx.fill();});if(!prefersReducedMotion)requestAnimationFrame(draw);};
    resize();draw();addEventListener('resize',resize);
  }

  // Hero depth only exists on Home; optional chaining keeps every page independent.
  if (!prefersReducedMotion) addEventListener('scroll',()=>requestAnimationFrame(()=>{
    const y=scrollY, portrait=qs('.hero-portrait'), orbitA=qs('.orbit-one'), orbitB=qs('.orbit-two');
    if(portrait&&y<innerHeight)portrait.style.transform=`translateY(${y*.075}px)`;
    if(orbitA)orbitA.style.transform=`rotate(${y*.025}deg)`; if(orbitB)orbitB.style.transform=`rotate(${-y*.04}deg)`;
  }),{passive:true});
})();
