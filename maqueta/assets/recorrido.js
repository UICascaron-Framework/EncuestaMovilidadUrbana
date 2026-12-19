/* recorrido.js · propio de esta maqueta. Hace que las acciones de la pantalla lleven al estado que
   sigue con el mismo conmutador de maqueta.js, sin tocarlo: un enlace con data-ir="<estado>" pulsa
   el botón de ese estado en la barra «Estados de la maqueta», y ?estado=<estado> en la dirección
   abre la vista en ese estado (así llegan los enlaces desde otra vista). Si la sección visible
   trae data-chip, el chip de la barra muestra ese texto (el chip sigue al estado). No arma clases. */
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
    var sup = document.querySelector('.mq-superficie');
    var chip = document.querySelector('.emu-chip');
    function atarChip() {
      var s = document.querySelector('.mq-estado:not([hidden])[data-chip]');
      if (s && chip) chip.textContent = s.getAttribute('data-chip');
    }
    if (sup && chip) {
      new MutationObserver(atarChip).observe(sup, { attributes: true, attributeFilter: ['data-estado'] });
      atarChip();
    }
    var m = /[?&]estado=([a-z-]+)/.exec(window.location.search);
    if (m) pulsar(m[1]);
  });
})();
