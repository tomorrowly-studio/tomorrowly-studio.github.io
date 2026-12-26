(function () {
  var list = document.querySelector('.jlist'), q = document.getElementById('jsearch'), t = document.getElementById('jtopic'), y = document.getElementById('jyear');
  if (!q) return;
  function apply() {
    var term = q.value.trim().toLowerCase(), shown = 0;
    list.querySelectorAll('.jrow').forEach(function (c) {
      var ok = (!t.value || c.dataset.topics.split('|').indexOf(t.value) >= 0) && (!y.value || c.dataset.year === y.value) && (!term || c.dataset.text.indexOf(term) >= 0);
      c.hidden = !ok; if (ok) shown++;
    });
    document.querySelector('.jempty').hidden = shown > 0;
  }
  q.addEventListener('input', apply); t.addEventListener('change', apply); y.addEventListener('change', apply);
})();
