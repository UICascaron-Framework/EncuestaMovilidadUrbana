/* maqueta.js · conmutador de estados (IA.CDD, Knowledge-Estilo-Web §5). Se copia sin editar.
   Muestra la section.mq-estado cuyo data-estado coincide y oculta las demás con hidden;
   marca aria-pressed en el botón y lleva el foco al título de la sección. No arma clases. */
(function () {
  function irA(estado) {
    var sup = document.querySelector('.mq-superficie');
    if (!sup) return;
    sup.setAttribute('data-estado', estado);
    sup.querySelectorAll('.mq-estado').forEach(function (s) {
      s.hidden = s.getAttribute('data-estado') !== estado;
    });
    document.querySelectorAll('.mq-bar__btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-ir') === estado));
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var sup = document.querySelector('.mq-superficie');
    if (!sup) return;
    document.querySelectorAll('.mq-bar__btn').forEach(function (b) {
      b.addEventListener('click', function () {
        irA(b.getAttribute('data-ir'));
        var t = document.querySelector('.mq-estado:not([hidden]) h2, .mq-estado:not([hidden]) [role="alert"]');
        if (t) { t.setAttribute('tabindex', '-1'); t.focus(); }
      });
    });
    irA(sup.getAttribute('data-estado') || 'datos');
  });
})();
