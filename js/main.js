/* PESO — sheet behaviour */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scan cycle counter ---------- */
  var scan = document.getElementById('scan');
  var scanms = document.getElementById('scanms');
  if (scan) {
    var n = 0;
    var set = function () {
      n = (n + 1) % 10000;
      scan.textContent = String(n).padStart(4, '0');
      if (scanms) scanms.textContent = String(8 + ((n * 7) % 9));
    };
    set();
    setInterval(set, 140);
  }

  /* ---------- ladder rung ---------- */
  var ladder = document.getElementById('ladder');
  if (ladder) {
    var lampTxt = document.getElementById('lamp-txt');
    var btnStart = document.getElementById('btn-start');
    var btnStop = document.getElementById('btn-stop');
    var timer = null;

    var setState = function (on) {
      ladder.classList.toggle('on', on);
      if (lampTxt) lampTxt.textContent = on ? 'MOTOR RUN' : 'IDLE';
    };

    var start = function () {
      clearTimeout(timer);
      ladder.classList.remove('pressing');
      setState(true);
    };

    var stop = function () {
      clearTimeout(timer);
      ladder.classList.add('pressing');
      setState(false);
      timer = setTimeout(function () { ladder.classList.remove('pressing'); }, 420);
    };

    if (btnStart) btnStart.addEventListener('click', start);
    if (btnStop) btnStop.addEventListener('click', stop);

    ladder.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      ladder.classList.contains('on') ? stop() : start();
    });

    /* energise once, when the rung first comes into view */
    if (!reduce && 'IntersectionObserver' in window) {
      var once = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            setTimeout(start, 650);
            once.disconnect();
          }
        });
      }, { threshold: 0.55 });
      once.observe(ladder);
    }
  }

  /* ---------- centre the wide drawing on small screens ---------- */
  var svgWrap = document.querySelector('.ladder__svg');
  if (svgWrap && svgWrap.scrollWidth > svgWrap.clientWidth) {
    svgWrap.scrollLeft = (svgWrap.scrollWidth - svgWrap.clientWidth) / 2;
  }

  /* ---------- reveal on scroll ---------- */
  var targets = document.querySelectorAll('.feature, .index, .card, .revs, .about__text, .plates, .pitem, .fig__note, .sec-head');
  targets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- mobile menu ---------- */
  var burger = document.querySelector('.bar__burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.hasAttribute('hidden');
      if (open) { menu.removeAttribute('hidden'); } else { menu.setAttribute('hidden', ''); }
      burger.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.setAttribute('hidden', '');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- project filters ---------- */
  var chips = document.querySelectorAll('.chip');
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var want = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        document.querySelectorAll('.pitem').forEach(function (item) {
          var cat = item.getAttribute('data-cat');
          item.hidden = !(want === 'all' || cat === want);
        });
        document.querySelectorAll('.platecard').forEach(function (p) {
          p.hidden = !(want === 'all' || p.getAttribute('data-cat') === want);
        });
      });
    });
  }
})();
