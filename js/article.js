(function () {
  function openFrom(hash) {
    var el = hash && document.getElementById(hash.slice(1));
    if (el && el.tagName === 'DETAILS') { el.open = true; }
  }
  document.querySelectorAll('.story-matrix .tile').forEach(function (a) {
    a.addEventListener('click', function () { openFrom(a.getAttribute('href')); });
  });
  window.addEventListener('hashchange', function () { openFrom(location.hash); });
  openFrom(location.hash);
})();
