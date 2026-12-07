const eventos = [
  { titulo: 'Pinta tu propia tote bag', tipo: 'taller', fecha: 'Sáb, 14 jun', lugar: 'Casa Taller · Centro', icono: '🎨' },
  { titulo: 'Música en la terraza', tipo: 'musica', fecha: 'Vie, 20 jun', lugar: 'La Esquina Cultural', icono: '🎸' },
  { titulo: 'Intercambio de libros', tipo: 'comunidad', fecha: 'Dom, 22 jun', lugar: 'Parque del barrio', icono: '📚' },
  { titulo: 'Cerámica para principiantes', tipo: 'taller', fecha: 'Sáb, 28 jun', lugar: 'Tierra Estudio', icono: '🏺' },
  { titulo: 'Sesión acústica', tipo: 'musica', fecha: 'Jue, 3 jul', lugar: 'Patio Sonoro', icono: '🎤' },
  { titulo: 'Huerta comunitaria', tipo: 'comunidad', fecha: 'Dom, 6 jul', lugar: 'Huerta La 12', icono: '🌱' }
];
const listaEventos = document.querySelector('#event-list');
function mostrarEventos(tipo = 'todos') {
  const visibles = tipo === 'todos' ? eventos : eventos.filter(evento => evento.tipo === tipo);
  listaEventos.innerHTML = visibles.map(evento => `
    <article class="event-card"><div class="event-art" aria-hidden="true">${evento.icono}</div>
      <div class="event-info"><div class="event-meta"><span>${evento.tipo}</span><span>${evento.fecha}</span></div>
        <h3>${evento.titulo}</h3><p>Un espacio abierto para aprender, compartir y pasar un buen rato.</p>
        <div class="event-place">⌖ &nbsp;${evento.lugar}</div></div>
    </article>`).join('');
}
document.querySelector('.event-filters').addEventListener('click', evento => {
  const boton = evento.target.closest('button');
  if (!boton) return;
  document.querySelectorAll('.event-filters button').forEach(filtro => filtro.classList.remove('active'));
  boton.classList.add('active');
  mostrarEventos(boton.dataset.type);
});
document.querySelector('#subscribe-form').addEventListener('submit', evento => {
  evento.preventDefault();
  const correo = document.querySelector('#email').value.trim();
  const mensaje = document.querySelector('#form-message');
  if (!correo) {
    mensaje.textContent = 'Escribe tu correo para continuar.';
    return;
  }
  mensaje.textContent = `¡Listo! Enviaremos novedades a ${correo}.`;
  evento.target.reset();
});
mostrarEventos();
