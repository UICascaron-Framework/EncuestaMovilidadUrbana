/* recorrido.js · propio de esta maqueta. Hace que las acciones de la pantalla lleven al estado que
   sigue con el mismo conmutador de maqueta.js, sin tocarlo: un enlace con data-ir="<estado>" pulsa
   el botón de ese estado en la barra «Estados de la maqueta», y ?estado=<estado> en la dirección
   abre la vista en ese estado (así llegan los enlaces desde otra vista). No arma clases. */
(function () {
  function pulsar(estado) {
    var b = document.querySelector('.mq-bar__btn[data-ir="' + estado + '"]');
    if (!b) return false;
    b.click();
    return true;
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[data-ir]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (pulsar(a.getAttribute('data-ir'))) e.preventDefault();
      });
    });
    var m = /[?&]estado=([a-z-]+)/.exec(window.location.search);
    if (m) pulsar(m[1]);
  });
})();
