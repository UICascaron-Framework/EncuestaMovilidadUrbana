/* recorrido.js · propio de esta maqueta. Hace que las acciones de la pantalla lleven al estado que
   sigue con el mismo conmutador de maqueta.js, sin tocarlo: un enlace con data-ir="<estado>" pulsa
   el botón de ese estado en la barra «Estados de la maqueta», y ?estado=<estado> en la dirección
   abre la vista en ese estado (así llegan los enlaces desde otra vista). Si la sección visible
   trae data-chip, el chip de la barra muestra ese texto (el chip sigue al estado). Si trae
   data-pendientes, la insignia de «Por enviar» y el nombre de su enlace muestran esa cifra; sin
   data-pendientes vuelven a la cifra escrita en la página. No arma clases. */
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
    var ins = document.querySelector('.emu-insignia');
    var enlace = ins ? ins.closest('a') : null;
    var base = ins ? ins.textContent : null;
    function atarPendientes() {
      if (!ins) return;
      var s = document.querySelector('.mq-estado:not([hidden])[data-pendientes]');
      var n = s ? s.getAttribute('data-pendientes') : base;
      ins.textContent = n;
      ins.style.display = n === '0' ? 'none' : '';
      if (enlace) enlace.setAttribute('aria-label', 'Por enviar: ' + n + (n === '1' ? ' encuesta' : ' encuestas'));
    }
    function atar() { atarChip(); atarPendientes(); }
    if (sup && (chip || ins)) {
      new MutationObserver(atar).observe(sup, { attributes: true, attributeFilter: ['data-estado'] });
      atar();
    }
    var m = /[?&]estado=([a-z-]+)/.exec(window.location.search);
    if (m) pulsar(m[1]);
  });
})();
