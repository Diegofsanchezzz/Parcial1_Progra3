// carta.js
class Carta {
  constructor(id, urlScryFall, nombre, urlImagen, precio) {
    this.id = Number(id);
    this.urlScryFall = urlScryFall || ''; // enlace a scryfall / url
    this.nombre = nombre || '';
    this.urlImagen = urlImagen || '';
    this.precio = Number(precio) || 0;
  }

  // Devuelve un string JSON que representa al objeto
  toJsonString() {
    return JSON.stringify({
      id: this.id,
      urlScryFall: this.urlScryFall,
      nombre: this.nombre,
      urlImagen: this.urlImagen,
      precio: this.precio
    });
  }


  //............................................................................... 



  // Crea instancia desde string JSON O desde objeto (si se pasa objeto)
  static createFromJsonString(json) {
    try {
      const obj = (typeof json === 'string') ? JSON.parse(json) : json;
      // soporta distintos nombres de campo si la API cambia levemente
      const id = obj.id ?? obj.ID ?? obj._id;
      const urlScryFall = obj.urlScryFall ?? obj.url ?? obj.scryfallUri ?? obj.scryfall_uri ?? '';
      const nombre = obj.nombre ?? obj.name ?? obj.title ?? '';
      const urlImagen = obj.urlImagen ?? obj.image ?? (obj.images && obj.images[0]) ?? '';
      const precio = obj.precio ?? obj.price ?? 0;
      return new Carta(id, urlScryFall, nombre, urlImagen, precio);
    } catch (e) {
      console.error('createFromJsonString error:', e, json);
      return null;
    }//...............................................................................
  }

  // Crea elemento HTML para mostrar la carta
  createHtmlElement() {
    const article = document.createElement('article');
    article.className = 'card';

    const title = document.createElement('h3');
    title.textContent = this.nombre || `Carta #${this.id}`;

    const img = document.createElement('img');
    img.src = this.urlImagen || '';
    img.alt = this.nombre || 'imagen carta';
    // Al clickear la imagen, abrir en otra pestaña el link (urlScryFall o url)
    img.addEventListener('click', (e) => {
      const url = this.urlScryFall || this.url || '';
      if (url) window.open(url, '_blank');
    });

    const precioP = document.createElement('p');
    precioP.textContent = `Precio: $${Number(this.precio).toFixed(2)}`;

    const btnGuardar = document.createElement('button');
    btnGuardar.textContent = 'Guardar';
    btnGuardar.addEventListener('click', () => {
      Carta.guardarCarta(this);
      btnGuardar.textContent = 'Guardada ✓';
      btnGuardar.disabled = true;
    });

    // Si ya está guardada, marcar el botón
    if (Carta.estaGuardada(this.id)) {
      btnGuardar.textContent = 'Guardada ✓';
      btnGuardar.disabled = true;
    }

    article.appendChild(title);
    article.appendChild(img);
    article.appendChild(precioP);
    article.appendChild(btnGuardar);

    return article;
  }

  // Guarda la carta en el localStorage (array de strings JSON)
  static guardarCarta(carta) {
    if (!carta) return;
    const key = 'cartasGuardadas';
    // guardamos un array de strings JSON para que createFromJsonString sea compatible
    const almacenado = JSON.parse(localStorage.getItem(key) || '[]'); // array de strings
    // evitar duplicados por id
    const existe = almacenado.some(s => {
      try {
        const o = JSON.parse(s);
        return Number(o.id) === Number(carta.id);
      } catch { return false; }
    });
    if (!existe) {
      almacenado.push(carta.toJsonString());
      localStorage.setItem(key, JSON.stringify(almacenado));
    }
  }

  // Helper: comprobar si ya está guardada (por id)
  static estaGuardada(id) {
    const key = 'cartasGuardadas';
    const almacenado = JSON.parse(localStorage.getItem(key) || '[]');
    return almacenado.some(s => {
      try { const o = JSON.parse(s); return Number(o.id) === Number(id); }
      catch { return false; }
    });
  }
}

// Export global (no modules) para que main.js y guardados.html vean la clase
window.Carta = Carta;
