(function () {
  var topic = '', grid = document.querySelector('.jgrid'), q = document.getElementById('jsearch'), y = document.getElementById('jyear');
  function apply() {
    var term = q.value.trim().toLowerCase(), shown = 0;
    grid.querySelectorAll('.jcard').forEach(function (c) {
      var ok = (!topic || c.dataset.topics.split('|').indexOf(topic) >= 0) && (!y.value || c.dataset.year === y.value) && (!term || c.dataset.text.indexOf(term) >= 0);
      c.hidden = !ok; if (ok) shown++;
    });
    document.querySelector('.jempty').hidden = shown > 0;
  }
  document.querySelector('.chips').addEventListener('click', function (ev) {
    var b = ev.target.closest('.chip'); if (!b) return;
    topic = b.dataset.topic;
    this.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
    apply();
  });
  q.addEventListener('input', apply); y.addEventListener('change', apply);
})();
