(function () {
  var q = new URLSearchParams(location.search);
  var code = q.get('code');
  var err = q.get('error');
  if (err) {
    document.getElementById('title').textContent = 'Authorization not completed';
    document.getElementById('lead').textContent = 'TikTok returned: ' + err + (q.get('error_description') ? ' (' + q.get('error_description') + ')' : '') + '. Start the connection again.';
    document.getElementById('code').style.display = 'none';
  } else if (code) {
    document.getElementById('code').textContent = code;
  } else {
    document.getElementById('title').textContent = 'Nothing to show';
    document.getElementById('lead').textContent = 'This page is the return address for connecting Forkcast Publisher to a platform account.';
    document.getElementById('code').style.display = 'none';
  }
})();
