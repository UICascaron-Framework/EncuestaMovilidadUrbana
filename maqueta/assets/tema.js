/* tema.js · tema elegido por el usuario (VIEW-09, LAZ-0014). Aplica data-theme en <html> y lo recuerda.
   "sistema" quita el atributo y deja actuar prefers-color-scheme. localStorage va en try/catch. */
(function () {
  var CLAVE = 'trayecto-tema', html = document.documentElement;
  function aplicar(t) {
    if (t === 'claro') html.setAttribute('data-theme', 'light');
    else if (t === 'oscuro') html.setAttribute('data-theme', 'dark');
    else html.removeAttribute('data-theme');
  }
  function leer() { try { return localStorage.getItem(CLAVE) || 'sistema'; } catch (e) { return 'sistema'; } }
  aplicar(leer());
  document.addEventListener('DOMContentLoaded', function () {
    var actual = leer();
    document.querySelectorAll('input[name="tema"]').forEach(function (r) {
      r.checked = r.value === actual;
      r.addEventListener('change', function () {
        aplicar(r.value);
        try { localStorage.setItem(CLAVE, r.value); } catch (e) { /* sin almacenamiento: vale sólo en esta vista */ }
      });
    });
  });
})();
