(function () {
  var grid = document.querySelector('.matrix-grid');
  if (!grid) return;
  var note = document.querySelector('.matrix-note');
  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    grid.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    note.textContent = btn.dataset.note;
  });
})();
