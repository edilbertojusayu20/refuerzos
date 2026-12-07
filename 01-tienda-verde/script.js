const productos = [
  { nombre: 'Botella reutilizable', categoria: 'accesorios', precio: 48000, icono: '🧴' },
  { nombre: 'Bolsa para mercado', categoria: 'accesorios', precio: 22000, icono: '👜' },
  { nombre: 'Maceta de barro', categoria: 'hogar', precio: 35000, icono: '🪴' },
  { nombre: 'Taza de cerámica', categoria: 'hogar', precio: 29000, icono: '☕' },
  { nombre: 'Set de cubiertos', categoria: 'accesorios', precio: 26000, icono: '🍴' },
  { nombre: 'Vela de soya', categoria: 'hogar', precio: 32000, icono: '🕯️' }
];
const contenedor = document.querySelector('#product-grid');
const contador = document.querySelector('#cart-count');
const toast = document.querySelector('#toast');
let cantidadCarrito = 0;
let tiempoToast;

function mostrarProductos(categoria = 'todos') {
  const lista = categoria === 'todos' ? productos : productos.filter(producto => producto.categoria === categoria);
  contenedor.innerHTML = lista.map((producto, indice) => `
    <article class="product-card">
      <div class="product-image" aria-hidden="true">${producto.icono}</div>
      <div class="product-info"><small>${producto.categoria}</small><h3>${producto.nombre}</h3>
        <div class="product-bottom"><strong>$${producto.precio.toLocaleString('es-CO')}</strong>
          <button class="add-button" type="button" data-product="${producto.nombre}" aria-label="Agregar ${producto.nombre} al carrito">+</button>
        </div>
      </div>
    </article>`).join('');
}
function mostrarAviso(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add('show');
  clearTimeout(tiempoToast);
  tiempoToast = setTimeout(() => toast.classList.remove('show'), 1800);
}
document.querySelector('.filters').addEventListener('click', evento => {
  const boton = evento.target.closest('.filter');
  if (!boton) return;
  document.querySelectorAll('.filter').forEach(filtro => filtro.classList.remove('active'));
  boton.classList.add('active');
  mostrarProductos(boton.dataset.category);
});
contenedor.addEventListener('click', evento => {
  const boton = evento.target.closest('.add-button');
  if (!boton) return;
  cantidadCarrito++;
  contador.textContent = cantidadCarrito;
  mostrarAviso(`${boton.dataset.product} agregado al carrito`);
});
document.querySelector('.cart').addEventListener('click', () => mostrarAviso(`Tienes ${cantidadCarrito} producto(s) en el carrito`));
mostrarProductos();
