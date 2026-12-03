// Fija el tema antes del primer pintado (sin parpadeo): la elección guardada o, si no hay, la del sistema.
(function () {
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  function saved() {
    try {
      var t = localStorage.getItem('bp-theme');
      return t === 'dark' || t === 'light' ? t : null;
    } catch (e) {
      return null;
    }
  }
  function apply() {
    var theme = saved() || (media.matches ? 'dark' : 'light');
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#17100c' : '#f7f0e7');
  }
  apply();
  // Sin elección propia, sigue al sistema si cambia con la página abierta.
  if (media.addEventListener) media.addEventListener('change', apply);
  window.addEventListener('bp-theme', apply);
})();
