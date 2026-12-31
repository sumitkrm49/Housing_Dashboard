/* Runs before the page draws, so the saved theme and text size apply without a flash. */
(function () {
  var r = document.documentElement;
  try {
    if (localStorage.getItem('ukpTheme') === 'dark') r.dataset.theme = 'dark';
    var s = +localStorage.getItem('ukpSize'); if (s) r.style.fontSize = (100 + s * 12.5) + '%';
  } catch (e) { /* storage blocked: defaults apply */ }
})();
