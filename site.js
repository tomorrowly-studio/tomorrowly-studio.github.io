/* Forkcast site motion. Small and purposeful: header on scroll, the 3D matrix in the hero,
   the scroll story in "How it works" and the statement that brightens word by word.
   Everything turns off under prefers-reduced-motion. No tracking, no external requests. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header gets a line and a soft background once the page scrolls
  var head = document.querySelector('.site-head');
  function onScrollHead() { if (head) head.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScrollHead, { passive: true });
  onScrollHead();

  // Hero: 3D matrix that follows the pointer, lifts a future on hover and cycles when idle
  var stage = document.getElementById('stage');
  var plane = document.getElementById('plane');
  if (stage && plane) {
    var slabs = Array.prototype.slice.call(plane.querySelectorAll('.slab'));
    var capName = document.getElementById('capName'), capLine = document.getElementById('capLine');
    var active = 1, idle = null, rx = 0, ry = 0, tx = 0, ty = 0;
    function pick(i) {
      active = i;
      slabs.forEach(function (s, j) { s.classList.toggle('on', j === i); s.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      capName.textContent = slabs[i].dataset.name;
      capLine.textContent = slabs[i].dataset.line;
    }
    function startIdle() {
      if (reduce) return;
      clearInterval(idle);
      idle = setInterval(function () { pick((active + 1) % slabs.length); }, 3200);
    }
    slabs.forEach(function (s, i) {
      s.addEventListener('mouseenter', function () { clearInterval(idle); pick(i); });
      s.addEventListener('focus', function () { clearInterval(idle); pick(i); });
      s.addEventListener('click', function () { clearInterval(idle); pick(i); });
    });
    stage.addEventListener('mouseleave', function () { tx = 0; ty = 0; startIdle(); });
    if (!reduce) {
      stage.addEventListener('pointermove', function (ev) {
        var r = stage.getBoundingClientRect();
        tx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((ev.clientY - r.top) / r.height - 0.5) * 2;
      });
      (function loop() {
        rx += (tx - rx) * 0.08; ry += (ty - ry) * 0.08;
        plane.style.setProperty('--tz', (-42 + rx * 9).toFixed(2) + 'deg');
        plane.style.setProperty('--tx', (56 - ry * 7).toFixed(2) + 'deg');
        requestAnimationFrame(loop);
      })();
    }
    pick(1);
    startIdle();
  }

  // How it works: all five steps are visible at once. A slow highlight walks through them so the
  // order reads at a glance. It pauses while the pointer is on the row and is off for reduced motion.
  var row = document.querySelector('.how-row');
  if (row && !reduce) {
    var steps = row.querySelectorAll('.step'), at = 0, paused = false;
    steps[0].classList.add('on');
    setInterval(function () {
      if (paused || document.hidden) return;
      steps[at].classList.remove('on'); at = (at + 1) % steps.length; steps[at].classList.add('on');
    }, 2600);
    row.addEventListener('pointerenter', function () { paused = true; steps.forEach(function (x) { x.classList.remove('on'); }); });
    row.addEventListener('pointerleave', function () { paused = false; steps[at].classList.add('on'); });
  }

  // Statement: words brighten as it scrolls through the screen
  var st = document.getElementById('statement');
  if (st) {
    var words = st.textContent.trim().split(/\s+/);
    st.innerHTML = words.map(function (w) { return '<span>' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; }).join(' ');
    var spans = st.querySelectorAll('span');
    function paint() {
      var r = st.getBoundingClientRect(), vh = window.innerHeight;
      var p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.45)));
      var lit = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle('lit', i < lit); });
    }
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    paint();
  }
})();
