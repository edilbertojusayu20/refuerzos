const consejos = [
  'Lleva agua, revisa el clima y deja tiempo para explorar sin itinerario.',
  'Apoya los negocios locales: pregunta por productos y platos de la región.',
  'Empaca solo lo necesario y lleva una bolsa para guardar tus residuos.',
  'Consulta los horarios de transporte con anticipación para viajar con calma.'
];
let consejoActual = 0;
document.querySelector('#tip-button').addEventListener('click', () => {
  consejoActual = (consejoActual + 1) % consejos.length;
  document.querySelector('#tip-text').textContent = consejos[consejoActual];
});
const botonMenu = document.querySelector('#menu-toggle');
const navegacion = document.querySelector('#main-nav');
botonMenu.addEventListener('click', () => {
  const estaAbierto = navegacion.classList.toggle('open');
  botonMenu.setAttribute('aria-expanded', estaAbierto);
  botonMenu.setAttribute('aria-label', estaAbierto ? 'Cerrar menú' : 'Abrir menú');
  botonMenu.textContent = estaAbierto ? '×' : '☰';
});
navegacion.addEventListener('click', evento => {
  if (evento.target.closest('a')) {
    navegacion.classList.remove('open');
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú');
    botonMenu.textContent = '☰';
  }
});
