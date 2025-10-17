// main.js
const API_BASE = 'https://examenesutn.vercel.app/api/cartas/';
const CARDS_PER_PAGE = 6;
let startId = 1; // primer id a traer (1..6)

async function fetchCartaById(id) {
  try {
    const res = await fetch(`${API_BASE}${id}`);
    if (!res.ok) throw new Error(`Carta ${id} no encontrada (status ${res.status})`);
    const data = await res.json();
    // crear instancia de Carta usando createFromJsonString (acepta objeto)
    return Carta.createFromJsonString(JSON.stringify(data));
  } catch (e) {
    console.warn('fetchCartaById error para id', id, e);
    return null;
  }
}

async function loadPage(start) {
  const cont = document.getElementById('series');
  if (!cont) { console.error('No existe #cartas en el DOM'); return; }
  cont.innerHTML = ''; // eliminar cartas ya insertadas

  // solicitar las 6 cartas
  const cartasPromises = [];
  for (let i = start; i < start + CARDS_PER_PAGE; i++) {
    cartasPromises.push(fetchCartaById(i));
  }
  const resultados = await Promise.all(cartasPromises);

  // Si todas son null y start>1, volvemos atrás por seguridad
  const allNull = resultados.every(r => r === null);
  if (allNull && start > 1) {
    startId = Math.max(1, startId - CARDS_PER_PAGE);
    alert('No hay más cartas en la API. Volviendo a la página anterior.');
    await loadPage(startId);
    return;
  }

  resultados.forEach((carta, idx) => {
    if (carta) cont.appendChild(carta.createHtmlElement());
    else {
      const placeholder = document.createElement('div');
      placeholder.className = 'card placeholder';
      placeholder.textContent = `Carta ${start + idx} no disponible`;
      cont.appendChild(placeholder);
    }
  });

  updateControls();
}

function paginaSiguiente() {
  startId += CARDS_PER_PAGE;
  loadPage(startId);
}
function paginaAnterior() {
  if (startId === 1) return;
  startId = Math.max(1, startId - CARDS_PER_PAGE);
  loadPage(startId);
}

function updateControls() {
  const btnPrev = document.getElementById('anterior');
  const btnNext = document.getElementById('siguiente');
  if (btnPrev) btnPrev.disabled = startId === 1;
  // opcional: no sabemos max, así que dejamos Next siempre activo; la función loadPage revertirá si no hay más.
}

document.addEventListener('DOMContentLoaded', () => {
  const btnPrev = document.getElementById('anterior');
  const btnNext = document.getElementById('siguiente');
  if (btnPrev) btnPrev.addEventListener('click', paginaAnterior);
  if (btnNext) btnNext.addEventListener('click', paginaSiguiente);

  // Cargar primera página
  loadPage(startId);
});
