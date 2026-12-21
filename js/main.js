/**
 * ARTGUN — JavaScript principal
 * ==============================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* =============================
     NAVEGACIÓN — SCROLL & MOBILE
     ============================= */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* =============================
     CATÁLOGO — RENDERIZADO
     ============================= */
  const grid = document.getElementById('productosGrid');
  let categoriaActiva = 'todos';
  let textoBusqueda = '';
  const CANTIDAD_INICIAL_PRODUCTOS = 12;
  const CANTIDAD_EXTRA_PRODUCTOS = 12;
  let cantidadVisibleProductos = CANTIDAD_INICIAL_PRODUCTOS;
  let ordenActual = 'recientes';

  let imagenPersonalizada = null;
  let urlImagenPersonalizada = '';
  let catalogoRenderizado = false;
  function asegurarCatalogoRenderizado() {
    if (!catalogoRenderizado) {
      catalogoRenderizado = true;
      renderizarProductos();
    }
  }

  const CATEGORIAS_LABELS = {
    'cine-musica': 'Música',
    'cine':        'Cine',
    'anime':       'Anime',
    'otros':       'Otros',
    'ajedrez':     'Ajedrez',
    'futbol':      'Fútbol',
    'f1':          'F1',
    'motogp':      'MotoGP',
    'politica':    'Política',
    'basquet':     'Básquet',
    'arte':        'Arte & Paisajes'
  };
  const productoDialog = document.getElementById('productoDialog');
  const productoDialogImagen = document.getElementById('productoDialogImagen');
  const productoDialogNavegacion = productoDialog.querySelectorAll('[data-navegar-imagen]');
  const productoDialogCategoria = document.getElementById('productoDialogCategoria');
  const productoDialogTitulo = document.getElementById('productoDialogTitulo');
  const productoDialogDescripcion = document.getElementById('productoDialogDescripcion');
  const productoDialogVariantes = document.getElementById('productoDialogVariantes');
  const productoDialogConsulta = document.getElementById('productoDialogConsulta');
  const productoDialogCopiar = document.getElementById('productoDialogCopiar');
  const productoDialogEnlace = document.getElementById('productoDialogEnlace');
  const productoDialogCompartirEstado = document.getElementById('productoDialogCompartirEstado');
  const productoDialogCerrar = productoDialog.querySelector('.producto-dialog-cerrar');
  const carritoDialog = document.getElementById('carritoDialog');
  const carritoItems = document.getElementById('carritoItems');
  const carritoVacio = document.getElementById('carritoVacio');
  const carritoTotal = document.getElementById('carritoTotal');
  const carritoFinalizar = document.getElementById('carritoFinalizar');
  const navCarrito = document.getElementById('navCarrito');
  const navCarritoCantidad = document.getElementById('navCarritoCantidad');
  const carrito = [];
  let tarjetaActiva;
  let scrollAnterior = 0;
  let estilosBodyAntesDelDialog;

  // Íconos de colores para los marcos
  const COLOR_ICONS = {
    'Rojo':      '#D92727',
    'Azul':      '#1a6fbf',
    'Blanco':    '#FFFFFF',
    'Negro':     '#111111',
    'Dorado':    '#C9A84C',
    'Plateado':  '#A8A8A8'
  };

  function formatPrecio(precio) {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(precio);
  }

  function obtenerClaveCarrito(productoId, indiceVariante, color) {
    return `${productoId}|${indiceVariante}|${color}`;
  }

  function renderizarCarrito() {
    const cantidadTotal = carrito.reduce((total, item) => total + item.cantidad, 0);
    const total = carrito.reduce((suma, item) => {
      const producto = PRODUCTOS.find(p => p.id === item.productoId);
      return suma + producto.variantes[item.indiceVariante].precio * item.cantidad;
    }, 0);

    navCarritoCantidad.textContent = String(cantidadTotal);
    navCarrito.setAttribute(
      'aria-label',
      `Ver carrito, ${cantidadTotal} ${cantidadTotal === 1 ? 'producto' : 'productos'}`
    );
    carritoVacio.hidden = carrito.length > 0;
    carritoItems.hidden = carrito.length === 0;
    carritoTotal.textContent = formatPrecio(total);
    carritoFinalizar.disabled = carrito.length === 0;

    carritoItems.innerHTML = carrito.map(item => {
      const producto = PRODUCTOS.find(p => p.id === item.productoId);
      const variante = producto.variantes[item.indiceVariante];
      const clave = obtenerClaveCarrito(producto.id, item.indiceVariante, item.color);
      return `
        <article class="carrito-item">
          <img src="${producto.imagenPrincipal}" alt="" loading="lazy">
          <div class="carrito-item-info">
            <h3>${producto.nombre}</h3>
            <p>${variante.medida} · ${variante.tipo} · marco ${item.color}</p>
            <strong>${formatPrecio(variante.precio * item.cantidad)}</strong>
            <div class="carrito-cantidad" aria-label="Cantidad de ${producto.nombre}">
              <button type="button" data-carrito-accion="restar" data-carrito-clave="${clave}" aria-label="Quitar una unidad de ${producto.nombre}" ${item.cantidad === 1 ? 'disabled' : ''}>−</button>
              <span>${item.cantidad}</span>
              <button type="button" data-carrito-accion="sumar" data-carrito-clave="${clave}" aria-label="Agregar una unidad de ${producto.nombre}">+</button>
            </div>
          </div>
          <button class="carrito-item-eliminar" type="button" data-carrito-accion="eliminar" data-carrito-clave="${clave}" aria-label="Quitar ${producto.nombre} del carrito">×</button>
        </article>
      `;
    }).join('');
  }

  function agregarAlCarrito(producto, indiceVariante, color) {
    const variante = producto.variantes[indiceVariante];
    if (!variante || !variante.coloresMarco.includes(color)) return;

    const item = carrito.find(
      actual => actual.productoId === producto.id &&
        actual.indiceVariante === indiceVariante &&
        actual.color === color
    );
    if (item) {
      item.cantidad += 1;
    } else {
      carrito.push({ productoId: producto.id, indiceVariante, color, cantidad: 1 });
    }

    renderizarCarrito();
    if (!carritoDialog.open) carritoDialog.showModal();
  }

  function crearUrlPedidoCarrito() {
    const lineas = carrito.map(item => {
      const producto = PRODUCTOS.find(p => p.id === item.productoId);
      const variante = producto.variantes[item.indiceVariante];
      return `• ${item.cantidad} x ${producto.nombre} — ${variante.medida}, ${variante.tipo}, marco ${item.color}: ${formatPrecio(variante.precio * item.cantidad)}`;
    });
    const total = carrito.reduce((suma, item) => {
      const producto = PRODUCTOS.find(p => p.id === item.productoId);
      return suma + producto.variantes[item.indiceVariante].precio * item.cantidad;
    }, 0);
    const mensaje = `Hola ARTGUN! Quiero hacer este pedido:\n${lineas.join('\n')}\n\nTotal: ${formatPrecio(total)}`;
    return `https://wa.me/5492345683912?text=${encodeURIComponent(mensaje)}`;
  }

  function crearPastillasColor(colores, colorSeleccionado, clase = '') {
    return colores.map(color => {
      const hex = COLOR_ICONS[color] || '#ccc';
      const borde = color === 'Blanco' ? 'border:1.5px solid #ccc;' : 'border:1.5px solid transparent;';
      return `
        <button
          class="color-pastilla ${clase}"
          type="button"
          data-select-color="${color}"
          title="${color}"
          style="background:${hex};${borde}"
          aria-label="Elegir marco ${color}"
          aria-pressed="${color === colorSeleccionado}"
        ></button>
      `;
    }).join('');
  }

  function crearVariantesHTML(variantes, varianteSeleccionada = 0, colorSeleccionado = variantes[0].coloresMarco[0]) {
    return variantes.map((v, i) => `
      <div class="variante-item${i === varianteSeleccionada ? ' variante-activa' : ''}" data-idx="${i}">
        <div class="variante-info">
          <div class="variante-header">
            <button
              class="variante-select"
              type="button"
              data-select-variant="${i}"
              aria-pressed="${i === varianteSeleccionada}"
            >
              <span class="variante-medida">${v.medida}</span>
            </button>
            <span class="variante-tipo">${v.tipo}</span>
          </div>
          <div class="variante-colores">
            <span class="variante-colores-label">Colores:</span>
            <div class="colores-wrap">${crearPastillasColor(v.coloresMarco, i === varianteSeleccionada ? colorSeleccionado : '')}</div>
          </div>
        </div>
        <div class="variante-precio">${formatPrecio(v.precio)}</div>
      </div>
    `).join('');
  }

  function obtenerImagenesProducto(producto) {
    return [producto.imagenPrincipal, producto.imagenSecundaria].filter(Boolean);
  }

  function actualizarImagenTarjeta(producto, tarjeta, indice) {
    const imagenes = obtenerImagenesProducto(producto);
    const indiceNormalizado = (indice + imagenes.length) % imagenes.length;
    tarjeta.dataset.imagenSeleccionada = String(indiceNormalizado);
    const imagen = tarjeta.querySelector('.producto-imagen-wrap img');
    imagen.src = imagenes[indiceNormalizado];
    imagen.alt = `${producto.nombre} — imagen ${indiceNormalizado + 1} de ${imagenes.length}`;
  }

  function actualizarImagenDialog(producto, indice) {
    const imagenes = obtenerImagenesProducto(producto);
    const indiceNormalizado = (indice + imagenes.length) % imagenes.length;
    productoDialog.dataset.imagenSeleccionada = String(indiceNormalizado);
    productoDialogImagen.src = imagenes[indiceNormalizado];
    productoDialogImagen.alt = `${producto.nombre} — imagen ${indiceNormalizado + 1} de ${imagenes.length}`;
    productoDialogNavegacion.forEach(boton => {
      boton.hidden = imagenes.length < 2;
    });
  }

  function crearEnlaceProducto(producto) {
    const url = new URL(window.location.href);
    url.hash = `producto-${producto.id}`;
    return url.href;
  }

  function crearTarjetaProducto(producto) {
    const variantePrimaria = producto.variantes[0];
    const colorInicial = variantePrimaria.coloresMarco[0];
    const imagenes = obtenerImagenesProducto(producto);
    const esVistaMovil = window.matchMedia('(max-width: 640px)').matches;

    return `
      <article
        class="producto-card fade-in"
        data-id="${producto.id}"
        data-imagen-seleccionada="0"
        data-variante-seleccionada="0"
        data-color-seleccionado="${colorInicial}"
        tabindex="0"
        aria-label="Ver detalles de ${producto.nombre}"
        aria-haspopup="dialog"
        aria-expanded="false"
      >

        <div class="producto-imagen-wrap">
          <img
            src="${producto.imagenPrincipal}"
            alt="${producto.nombre}"
            loading="lazy"
          >
          <button
            class="producto-imagen-flecha producto-imagen-flecha-anterior"
            type="button"
            data-navegar-imagen="-1"
            aria-label="Ver imagen anterior de ${producto.nombre}"
            ${imagenes.length < 2 ? 'hidden' : ''}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <button
            class="producto-imagen-flecha producto-imagen-flecha-siguiente"
            type="button"
            data-navegar-imagen="1"
            aria-label="Ver imagen siguiente de ${producto.nombre}"
            ${imagenes.length < 2 ? 'hidden' : ''}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
          <span class="producto-badge">${CATEGORIAS_LABELS[producto.categoria] || producto.categoria}</span>
        </div>

        <div class="producto-info">
          <p class="producto-categoria">${CATEGORIAS_LABELS[producto.categoria] || producto.categoria}</p>
          <h3 class="producto-nombre">${producto.nombre}</h3>
          <p class="producto-descripcion">${producto.descripcion}</p>

          <!-- Variantes de tamaño y marco -->
          <div class="variantes-wrap">
            ${crearVariantesHTML(producto.variantes, 0, colorInicial)}
          </div>
        </div>

        <div class="producto-footer">
          <div class="producto-precio">
            <span class="desde">Elegido</span>
            ${formatPrecio(variantePrimaria.precio)}
          </div>
        </div>

        <button
          type="button"
          class="btn btn-primary btn-carrito-full producto-agregar"
          aria-label="${esVistaMovil ? `Elegir marco para ${producto.nombre}` : `Agregar ${producto.nombre} al carrito`}"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/>
            <circle cx="10" cy="21" r="1"/>
            <circle cx="18" cy="21" r="1"/>
          </svg>
          <span class="producto-cta-completo">Agregar al carrito</span>
          <span class="producto-cta-movil">Elegir marco</span>
        </button>

      </article>
    `;
  }

  function actualizarSeleccionProducto(contenedor, producto, indiceVariante, color) {
    const variante = producto.variantes[indiceVariante];
    if (!variante || !variante.coloresMarco.includes(color)) return;

    contenedor.dataset.varianteSeleccionada = String(indiceVariante);
    contenedor.dataset.colorSeleccionado = color;

    contenedor.querySelectorAll('.variante-item').forEach((fila, indice) => {
      const activa = indice === indiceVariante;
      fila.classList.toggle('variante-activa', activa);
      fila.querySelector('[data-select-variant]').setAttribute('aria-pressed', String(activa));
      fila.querySelectorAll('[data-select-color]').forEach(boton => {
        boton.setAttribute('aria-pressed', String(activa && boton.dataset.selectColor === color));
      });
    });

    const precio = contenedor.querySelector('.producto-precio');
    if (precio) precio.innerHTML = `<span class="desde">Elegido</span>${formatPrecio(variante.precio)}`;

  }

  function crearVariantesDialogHTML(variantes, indiceSeleccionado, colorSeleccionado) {
    return variantes.map((variante, indice) => `
      <div class="producto-dialog-variante variante-item${indice === indiceSeleccionado ? ' variante-activa' : ''}" data-idx="${indice}">
        <div class="producto-dialog-variante-info">
          <button
            class="variante-select"
            type="button"
            data-select-variant="${indice}"
            aria-pressed="${indice === indiceSeleccionado}"
          >
            <span class="variante-medida">${variante.medida}</span>
          </button>
          <span>${variante.tipo}</span>
          <div class="producto-dialog-colores variante-colores">
            <span>Colores:</span>
            <div class="colores-wrap">
              ${crearPastillasColor(variante.coloresMarco, indice === indiceSeleccionado ? colorSeleccionado : '', 'producto-dialog-color')}
            </div>
          </div>
        </div>
        <strong class="producto-dialog-precio">${formatPrecio(variante.precio)}</strong>
      </div>
    `).join('');
  }

  function actualizarSeleccionDialog(producto, indiceVariante, color) {
    const variante = producto.variantes[indiceVariante];
    if (!variante || !variante.coloresMarco.includes(color)) return;

    productoDialog.dataset.varianteSeleccionada = String(indiceVariante);
    productoDialog.dataset.colorSeleccionado = color;
    productoDialogVariantes.querySelectorAll('.variante-item').forEach((fila, indice) => {
      const activa = indice === indiceVariante;
      fila.classList.toggle('variante-activa', activa);
      fila.querySelector('[data-select-variant]').setAttribute('aria-pressed', String(activa));
      fila.querySelectorAll('[data-select-color]').forEach(boton => {
        boton.setAttribute('aria-pressed', String(activa && boton.dataset.selectColor === color));
      });
    });

    productoDialogConsulta.setAttribute('aria-label', `Agregar ${producto.nombre}, ${variante.medida}, marco ${color} al carrito`);
  }

  function abrirDetalleProducto(producto, tarjeta) {
    tarjetaActiva = tarjeta;
    tarjetaActiva.setAttribute('aria-expanded', 'true');
    const url = new URL(window.location.href);
    url.hash = `producto-${producto.id}`;
    window.history.replaceState(window.history.state, '', url);
    productoDialogCompartirEstado.textContent = '';
    productoDialogEnlace.hidden = true;
    const indiceVariante = Number(tarjeta.dataset.varianteSeleccionada || 0);
    const variante = producto.variantes[indiceVariante];
    const color = variante.coloresMarco.includes(tarjeta.dataset.colorSeleccionado)
      ? tarjeta.dataset.colorSeleccionado
      : variante.coloresMarco[0];
    scrollAnterior = window.scrollY;
    estilosBodyAntesDelDialog = {
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
      scrollBehavior: document.documentElement.style.scrollBehavior
    };
    actualizarImagenDialog(producto, Number(tarjeta.dataset.imagenSeleccionada || 0));
    productoDialogCategoria.textContent = CATEGORIAS_LABELS[producto.categoria] || producto.categoria;
    productoDialogTitulo.textContent = producto.nombre;
    productoDialogDescripcion.textContent = producto.descripcion;
    productoDialogVariantes.innerHTML = crearVariantesDialogHTML(producto.variantes, indiceVariante, color);
    actualizarSeleccionDialog(producto, indiceVariante, color);
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollAnterior}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    productoDialog.showModal();
    productoDialogCerrar.focus();
  }

  grid.addEventListener('click', event => {
    const tarjeta = event.target.closest('.producto-card[data-id]');
    if (!tarjeta) return;

    const producto = PRODUCTOS.find(item => String(item.id) === tarjeta.dataset.id);
    if (producto && event.target.closest('.producto-agregar')) {
      if (window.matchMedia('(max-width: 640px)').matches) {
        abrirDetalleProducto(producto, tarjeta);
      } else {
        agregarAlCarrito(
          producto,
          Number(tarjeta.dataset.varianteSeleccionada || 0),
          tarjeta.dataset.colorSeleccionado
        );
      }
      event.stopPropagation();
      return;
    }

    const botonImagen = event.target.closest('[data-navegar-imagen]');
    if (producto && botonImagen) {
      const indice = Number(tarjeta.dataset.imagenSeleccionada || 0) + Number(botonImagen.dataset.navegarImagen);
      actualizarImagenTarjeta(producto, tarjeta, indice);
      event.stopPropagation();
      return;
    }

    const filaVariante = event.target.closest('.variante-item');
    const botonSeleccion = event.target.closest('[data-select-variant], [data-select-color]');
    if (producto && filaVariante) {
      const indiceVariante = Number(filaVariante.dataset.idx);
      const variante = producto.variantes[indiceVariante];
      const color = botonSeleccion && botonSeleccion.hasAttribute('data-select-color')
        ? botonSeleccion.dataset.selectColor
        : (variante.coloresMarco.includes(tarjeta.dataset.colorSeleccionado)
          ? tarjeta.dataset.colorSeleccionado
          : variante.coloresMarco[0]);
      actualizarSeleccionProducto(tarjeta, producto, indiceVariante, color);
      event.stopPropagation();
      return;
    }

    if (event.target.closest('a, button, input, select, label')) return;
    if (producto) abrirDetalleProducto(producto, tarjeta);
  });

  grid.addEventListener('keydown', event => {
    const tarjeta = event.target.closest('.producto-card[data-id]');
    if (!tarjeta || (event.key !== 'Enter' && event.key !== ' ')) return;
    if (event.target !== tarjeta) return;

    event.preventDefault();
    const producto = PRODUCTOS.find(item => String(item.id) === tarjeta.dataset.id);
    if (producto) abrirDetalleProducto(producto, tarjeta);
  });

  productoDialogCerrar.addEventListener('click', () => productoDialog.close());
  productoDialogConsulta.addEventListener('click', () => {
    const producto = PRODUCTOS.find(item => String(item.id) === tarjetaActiva.dataset.id);
    if (producto) {
      agregarAlCarrito(
        producto,
        Number(productoDialog.dataset.varianteSeleccionada || 0),
        productoDialog.dataset.colorSeleccionado
      );
    }
  });
  navCarrito.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
    renderizarCarrito();
    if (!carritoDialog.open) carritoDialog.showModal();
  });
  document.getElementById('carritoCerrar').addEventListener('click', () => carritoDialog.close());
  carritoDialog.addEventListener('click', event => {
    if (event.target === carritoDialog) carritoDialog.close();
    const boton = event.target.closest('[data-carrito-accion]');
    if (!boton) return;

    const indice = carrito.findIndex(item =>
      obtenerClaveCarrito(item.productoId, item.indiceVariante, item.color) === boton.dataset.carritoClave
    );
    if (indice < 0) return;

    if (boton.dataset.carritoAccion === 'sumar') carrito[indice].cantidad += 1;
    if (boton.dataset.carritoAccion === 'restar') carrito[indice].cantidad -= 1;
    if (boton.dataset.carritoAccion === 'eliminar' || carrito[indice].cantidad < 1) {
      carrito.splice(indice, 1);
    }
    renderizarCarrito();
  });
  carritoFinalizar.addEventListener('click', () => {
    if (carrito.length === 0) return;
    window.open(crearUrlPedidoCarrito(), '_blank', 'noopener,noreferrer');
  });
  productoDialogCopiar.addEventListener('click', async () => {
    const producto = PRODUCTOS.find(item => String(item.id) === tarjetaActiva.dataset.id);
    if (!producto) {
      productoDialogCompartirEstado.textContent = 'No se encontró el producto para compartir.';
      return;
    }

    const enlace = crearEnlaceProducto(producto);
    productoDialogEnlace.value = enlace;
    productoDialogCompartirEstado.textContent = 'Copiando enlace...';

    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('El portapapeles no está disponible en este contexto.');
      }
      await navigator.clipboard.writeText(enlace);
      productoDialogEnlace.hidden = true;
      productoDialogCompartirEstado.textContent = 'Enlace copiado. Al abrirlo se mostrará este producto.';
    } catch {
      productoDialogEnlace.hidden = false;
      productoDialogEnlace.focus();
      productoDialogEnlace.select();
      productoDialogCompartirEstado.textContent = 'No se pudo copiar automáticamente. Seleccioná y copiá el enlace.';
    }
  });
  productoDialogNavegacion.forEach(boton => {
    boton.addEventListener('click', () => {
      const producto = PRODUCTOS.find(item => String(item.id) === tarjetaActiva.dataset.id);
      const indice = Number(productoDialog.dataset.imagenSeleccionada || 0) + Number(boton.dataset.navegarImagen);
      actualizarImagenDialog(producto, indice);
      actualizarImagenTarjeta(producto, tarjetaActiva, indice);
    });
  });
  productoDialogVariantes.addEventListener('click', event => {
    const boton = event.target.closest('[data-select-variant], [data-select-color]');
    const fila = event.target.closest('.variante-item');
    if (!fila) return;

    const colorActual = productoDialog.dataset.colorSeleccionado;
    const producto = PRODUCTOS.find(item => String(item.id) === tarjetaActiva.dataset.id);
    const indiceVariante = Number(fila.dataset.idx);
    const variante = producto.variantes[indiceVariante];
    const color = boton && boton.hasAttribute('data-select-color')
      ? boton.dataset.selectColor
      : (variante.coloresMarco.includes(colorActual) ? colorActual : variante.coloresMarco[0]);

    actualizarSeleccionProducto(tarjetaActiva, producto, indiceVariante, color);
    actualizarSeleccionDialog(producto, indiceVariante, color);
  });
  productoDialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      productoDialog.close();
    }
  });
  productoDialog.addEventListener('click', event => {
    if (event.target === productoDialog) productoDialog.close();
  });
  productoDialog.addEventListener('close', () => {
    const enlaceActual = new URL(window.location.href);
    if (tarjetaActiva && enlaceActual.hash === `#producto-${tarjetaActiva.dataset.id}`) {
      enlaceActual.hash = '';
      window.history.replaceState(window.history.state, '', enlaceActual);
    }

    const estilosRestaurados = estilosBodyAntesDelDialog;
    if (estilosRestaurados) {
      document.body.style.position = estilosRestaurados.position;
      document.body.style.top = estilosRestaurados.top;
      document.body.style.width = estilosRestaurados.width;
      document.body.style.overflow = estilosRestaurados.overflow;
      document.documentElement.style.scrollBehavior = 'auto';
    }

    window.requestAnimationFrame(() => {
      window.scrollTo(0, scrollAnterior);
      if (estilosRestaurados) {
        document.documentElement.style.scrollBehavior = estilosRestaurados.scrollBehavior;
        estilosBodyAntesDelDialog = null;
      }
      if (tarjetaActiva && tarjetaActiva.isConnected) {
        tarjetaActiva.setAttribute('aria-expanded', 'false');
        tarjetaActiva.focus({ preventScroll: true });
      }
    });
  });

  function crearTarjetaPersonalizada() {
    const opciones = Object.entries(VARIANTES)
      .filter(([, variante]) => variante.disponible !== false)
      .map(([id, variante]) => {
        const tipoMarco = variante.tipo.replace(/^Marco(?: de)? /i, '');
        const etiquetaMarco = tipoMarco.charAt(0).toUpperCase() + tipoMarco.slice(1);
        return `
          <option value="${id}">${variante.medida.replace(' cm', '')} · ${etiquetaMarco} · ${formatPrecio(variante.precio)}</option>
        `;
      }).join('');

    return `
      <article class="producto-card personalizado-card fade-in">
        <div class="producto-imagen-wrap personalizado-mockup">
          <span class="producto-badge">A tu gusto</span>
          <div class="personalizado-escena" aria-hidden="true">
            <div class="personalizado-cuadro">
              <img class="personalizado-preview" alt="Vista previa de tu imagen enmarcada" hidden>
              <div class="personalizado-placeholder">
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <rect x="7" y="7" width="34" height="34" rx="2" stroke="currentColor" stroke-width="2"/>
                  <circle cx="18" cy="18" r="3" stroke="currentColor" stroke-width="2"/>
                  <path d="m10 35 10-10 6 6 5-5 7 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>PON TU<br>IMAGEN AQUÍ</span>
              </div>
            </div>
            <span class="personalizado-luz"></span>
          </div>
          <span class="personalizado-mockup-caption">Tu foto, enmarcada</span>
        </div>

        <div class="producto-info">
          <p class="producto-categoria">Hecho para vos</p>
          <h3 class="producto-nombre">Tu imagen en un cuadro</h3>
          <p class="producto-descripcion">Elegí una foto o diseño y mirá cómo queda en nuestro mockup.</p>

          <label class="personalizado-upload" for="personalizadoArchivo">
            <input
              class="personalizado-file-input"
              id="personalizadoArchivo"
              type="file"
              accept="image/*"
              aria-describedby="personalizadoEstado"
            >
            <span class="personalizado-upload-icon" aria-hidden="true">＋</span>
            <span class="personalizado-upload-text">Elegir mi imagen</span>
          </label>
          <p class="personalizado-archivo" hidden></p>
          <p class="personalizado-estado" id="personalizadoEstado" role="status" aria-live="polite">
            La imagen se previsualiza solo en tu dispositivo.
          </p>

          <label class="personalizado-medida-label" for="personalizadoMedida">Tamaño y marco</label>
          <select class="personalizado-medida" id="personalizadoMedida">${opciones}</select>
          <label class="personalizado-medida-label" for="personalizadoColor">Color del marco</label>
          <select class="personalizado-medida" id="personalizadoColor">
            ${VARIANTES.plastico.coloresMarco.map(color => `<option value="${color}">${color}</option>`).join('')}
          </select>
          <p class="personalizado-nota">Al abrir WhatsApp, adjuntá allí la imagen para enviárnosla.</p>
        </div>

        <a
          class="btn btn-whatsapp btn-whatsapp-full personalizado-consulta"
          href="#seleccionar-imagen"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consultar por WhatsApp por tu cuadro personalizado"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span class="personalizado-cta-completo">Consultar por WhatsApp</span>
          <span class="personalizado-cta-movil">Consultar</span>
        </a>
      </article>
    `;
  }

  function actualizarTarjetaPersonalizada() {
    const tarjeta = grid.querySelector('.personalizado-card');
    if (!tarjeta) return;

    const preview = tarjeta.querySelector('.personalizado-preview');
    const placeholder = tarjeta.querySelector('.personalizado-placeholder');
    const nombreArchivo = tarjeta.querySelector('.personalizado-archivo');
    const enlace = tarjeta.querySelector('.personalizado-consulta');
    const selectorMedida = tarjeta.querySelector('#personalizadoMedida');
    const selectorColor = tarjeta.querySelector('#personalizadoColor');
    const medida = selectorMedida.value;
    const variante = VARIANTES[medida];
    const colorAnterior = selectorColor.value;
    selectorColor.replaceChildren(...variante.coloresMarco.map(color => {
      const opcion = document.createElement('option');
      opcion.value = color;
      opcion.textContent = color;
      return opcion;
    }));
    selectorColor.value = variante.coloresMarco.includes(colorAnterior)
      ? colorAnterior
      : variante.coloresMarco[0];
    const color = selectorColor.value;
    const estado = tarjeta.querySelector('.personalizado-estado');

    tarjeta.querySelector('.personalizado-cuadro').style.borderColor = COLOR_ICONS[color];

    if (imagenPersonalizada && urlImagenPersonalizada) {
      preview.src = urlImagenPersonalizada;
      preview.hidden = false;
      placeholder.hidden = true;
      nombreArchivo.textContent = imagenPersonalizada.name;
      nombreArchivo.hidden = false;
      enlace.href = `https://wa.me/5492345683912?text=${encodeURIComponent(
        `Hola ARTGUN! Quiero pedir un cuadro personalizado con mi imagen. Elegí ${variante.medida}, ${variante.tipo}, marco color ${color} (${formatPrecio(variante.precio)}). Voy a adjuntar la imagen en este chat.`
      )}`;
      enlace.classList.remove('personalizado-consulta-inactiva');
      estado.textContent = 'Vista previa lista. Tu imagen no se envía automáticamente.';
      return;
    }

    preview.removeAttribute('src');
    preview.hidden = true;
    placeholder.hidden = false;
    nombreArchivo.hidden = true;
    enlace.href = '#seleccionar-imagen';
    enlace.classList.add('personalizado-consulta-inactiva');
    estado.textContent = 'La imagen se previsualiza solo en tu dispositivo.';
  }

  function limpiarImagenPersonalizada() {
    if (urlImagenPersonalizada) URL.revokeObjectURL(urlImagenPersonalizada);
    imagenPersonalizada = null;
    urlImagenPersonalizada = '';
    actualizarTarjetaPersonalizada();
  }

  grid.addEventListener('change', event => {
    if (event.target.id === 'personalizadoArchivo') {
      const estado = grid.querySelector('.personalizado-estado');
      const archivo = event.target.files[0];
      if (!archivo) return;

      if (!archivo.type.startsWith('image/')) {
        limpiarImagenPersonalizada();
        estado.textContent = 'Elegí un archivo de imagen válido.';
        event.target.value = '';
        return;
      }

      if (archivo.size > 12 * 1024 * 1024) {
        limpiarImagenPersonalizada();
        estado.textContent = 'La imagen debe pesar menos de 12 MB.';
        event.target.value = '';
        return;
      }

      if (urlImagenPersonalizada) URL.revokeObjectURL(urlImagenPersonalizada);
      imagenPersonalizada = archivo;
      urlImagenPersonalizada = URL.createObjectURL(archivo);
      actualizarTarjetaPersonalizada();
    }

    if (event.target.id === 'personalizadoMedida' || event.target.id === 'personalizadoColor') {
      actualizarTarjetaPersonalizada();
    }
  });

  grid.addEventListener('click', event => {
    const enlace = event.target.closest('.personalizado-consulta');
    if (!enlace || imagenPersonalizada) return;

    event.preventDefault();
    const estado = grid.querySelector('.personalizado-estado');
    estado.textContent = 'Primero elegí una imagen para personalizar tu cuadro.';
    grid.querySelector('#personalizadoArchivo').focus();
  });

  window.addEventListener('beforeunload', () => {
    if (urlImagenPersonalizada) URL.revokeObjectURL(urlImagenPersonalizada);
  });

  function renderizarProductos() {
    let productosFiltrados = [...PRODUCTOS].filter(p => {
      const matchCategoria = categoriaActiva === 'todos' || p.categoria === categoriaActiva;
      const matchBusqueda  = p.nombre.toLowerCase().includes(textoBusqueda.toLowerCase()) ||
                             p.descripcion.toLowerCase().includes(textoBusqueda.toLowerCase());
      return matchCategoria && matchBusqueda;
    });

    if (ordenActual === 'recientes') {
      productosFiltrados.sort((a, b) => b.id - a.id);
    } else if (ordenActual === 'antiguos') {
      productosFiltrados.sort((a, b) => a.id - b.id);
    } else if (ordenActual === 'az') {
      productosFiltrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
    } else if (ordenActual === 'za') {
      productosFiltrados.sort((a, b) => b.nombre.localeCompare(a.nombre));
    }

    const busquedaPersonalizada = /personal|imagen|foto|tu cuadro/.test(textoBusqueda.toLowerCase());
    const mostrarPersonalizada = !textoBusqueda || busquedaPersonalizada;
    const cantidadActual = Math.min(cantidadVisibleProductos, productosFiltrados.length);
    const productosVisibles = productosFiltrados.slice(0, cantidadActual);
    const botonVerMas = document.getElementById('catalogoVerMas');
    const progresoCatalogo = document.getElementById('catalogoProgreso');
    const totalCatalogo = document.getElementById('catalogoTotal');

    if (productosFiltrados.length === 0 && !mostrarPersonalizada) {
      grid.innerHTML = `
        <div class="sin-resultados">
          <div class="icono">🎨</div>
          <h3>Sin Resultados</h3>
          <p>No encontramos cuadros que coincidan con tu búsqueda.<br>Intentá con otro término o categoría.</p>
        </div>
      `;
      botonVerMas.hidden = true;
      progresoCatalogo.textContent = '';
      totalCatalogo.textContent = `${PRODUCTOS.length} diseños publicados`;
      return;
    }

    const quedanMas = cantidadActual < productosFiltrados.length;
    const sentinel = quedanMas ? '<div id="catalogoSentinel"></div>' : '';

    grid.innerHTML = productosVisibles.map(crearTarjetaProducto).join('') +
      (mostrarPersonalizada ? crearTarjetaPersonalizada() : '') +
      sentinel;
    actualizarTarjetaPersonalizada();

    botonVerMas.hidden = true;
    progresoCatalogo.textContent = quedanMas
      ? `Mostrando ${cantidadActual} de ${productosFiltrados.length} productos`
      : `Mostrando ${productosFiltrados.length} productos`;
    totalCatalogo.textContent = `${PRODUCTOS.length} diseños publicados`;

    requestAnimationFrame(() => {
      grid.querySelectorAll('.fade-in').forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i % 8, 7) * 45}ms`;
        observer.observe(el);
      });
      const sentinelEl = document.getElementById('catalogoSentinel');
      if (sentinelEl) scrollObserver.observe(sentinelEl);
    });
  }

  document.getElementById('catalogoVerMas').hidden = true;

  /* =============================
     FILTROS
     ============================= */
  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
      btn.classList.add('activo');
      categoriaActiva = btn.dataset.categoria;
      cantidadVisibleProductos = CANTIDAD_INICIAL_PRODUCTOS;
      renderizarProductos();

    });
  });

  /* =============================
     ORDENAR
     ============================= */
  const ordenarSelect = document.getElementById('ordenarSelect');
  ordenarSelect.addEventListener('change', (e) => {
    ordenActual = e.target.value;
    renderizarProductos();
  });

  /* =============================
     BUSCADOR
     ============================= */
  const buscador = document.getElementById('buscador');
  let debounceTimer;

  buscador.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      textoBusqueda = e.target.value.trim();
      cantidadVisibleProductos = CANTIDAD_INICIAL_PRODUCTOS;
      renderizarProductos();

    }, 280);
  });

  /* =============================
     OBSERVER — FADE IN
     ============================= */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  const scrollObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      cantidadVisibleProductos += CANTIDAD_EXTRA_PRODUCTOS;
      renderizarProductos();
    }
  }, { rootMargin: '0px 0px 200px 0px' });

  document.querySelectorAll('.fade-in, .reveal-left, .reveal-right, .reveal-scale').forEach(el => observer.observe(el));

  /* =============================
     RENDERIZADO INICIAL
     ============================= */
  asegurarCatalogoRenderizado();
  const productoCompartido = window.location.hash.match(/^#producto-(\d+)$/);
  if (productoCompartido) {
    const producto = PRODUCTOS.find(item => String(item.id) === productoCompartido[1]);
    const tarjeta = producto && grid.querySelector(`.producto-card[data-id="${producto.id}"]`);
    if (producto && tarjeta) abrirDetalleProducto(producto, tarjeta);
  }

  /* =============================
     COLECCIONES TEMÁTICAS
     ============================= */
  const COLECCIONES = {
    'dragon-ball': {
      nombre: 'Dragon Ball',
      eyebrow: 'Anime',
      desc: 'Goku, Freezer y las sagas más épicas del anime. Un universo de poder y acción.',
      imagen: 'img/optimizadas/productos/gohan se enoja_3.webp',
      ids: [4, 5, 72]
    },
    'jordan': {
      nombre: 'Michael Jordan',
      eyebrow: 'Básquet',
      desc: 'El GOAT del baloncesto. Seis anillos, una leyenda.',
      imagen: 'img/optimizadas/productos/Jordan – The GOAT 3.webp',
      ids: [124, 142, 198, 199]
    },
    'boca': {
      nombre: 'Boca Juniors',
      eyebrow: 'Fútbol',
      desc: 'La pasión xeneize en cada cuadro. Azul y oro para siempre.',
      imagen: 'img/optimizadas/productos/Boca El Corazón del Templo 3.webp',
      ids: [20, 93, 113, 114, 115, 116, 117, 118, 119, 120, 125, 126]
    },
    'river': {
      nombre: 'River Plate',
      eyebrow: 'Fútbol',
      desc: 'El Monumental y la banda roja. El más grande.',
      imagen: 'img/optimizadas/productos/Estadio Monumental 3.webp',
      ids: [30]
    },
    'racing': {
      nombre: 'Racing Club',
      eyebrow: 'Fútbol',
      desc: 'La Academia. El Cilindro y la celeste y blanca.',
      imagen: 'img/optimizadas/productos/El_Cilindro 3.webp',
      ids: [43, 56]
    },
    'san-lorenzo': {
      nombre: 'San Lorenzo',
      eyebrow: 'Fútbol',
      desc: 'El Ciclón azulgrana. El Nuevo Gasómetro y su historia.',
      imagen: 'img/optimizadas/productos/San lorenz- collage 3.webp',
      ids: [135, 136, 137, 138, 139]
    },
    'messi': {
      nombre: 'Messi',
      eyebrow: 'Fútbol',
      desc: 'El mejor de todos los tiempos. Cada cuadro, una obra maestra.',
      imagen: 'img/optimizadas/productos/messi goat 3.webp',
      ids: [11, 14, 21, 55, 106, 127, 128, 129, 130, 131, 162, 163, 164, 165, 166, 204]
    },
    'redondos': {
      nombre: 'Patricio Rey',
      eyebrow: 'Música',
      desc: 'Los Redonditos de Ricota y el Indio Solari. El rock más grande.',
      imagen: 'img/optimizadas/productos/Poster Los Redondos 3.webp',
      ids: [16, 25, 26, 35, 74, 132, 133, 159, 168, 169, 170]
    },
    'airbag': {
      nombre: 'Airbag',
      eyebrow: 'Música',
      desc: 'Los hermanos Sardelli y el rock argentino contemporáneo.',
      imagen: 'img/optimizadas/productos/Airbag – Hermandad en Blanco y Negro 3.webp',
      ids: [145, 146, 147, 148, 149, 150, 151, 152, 153, 154]
    },
    'michael-jackson': {
      nombre: 'Michael Jackson',
      eyebrow: 'Música',
      desc: 'El Rey del Pop en sus ediciones más icónicas.',
      imagen: 'img/optimizadas/productos/michael gold mockup 3.webp',
      ids: [7, 8, 12]
    }
  };

  // Poblar contadores
  document.querySelectorAll('[data-coleccion-count]').forEach(el => {
    const col = COLECCIONES[el.dataset.coleccionCount];
    if (col) el.textContent = `${col.ids.length} cuadros`;
  });

  const coleccionPanel = document.getElementById('coleccionPanel');
  const coleccionPanelBackdrop = document.getElementById('coleccionPanelBackdrop');
  const coleccionPanelGrid = document.getElementById('coleccionPanelGrid');
  const coleccionPanelCerrar = document.getElementById('coleccionPanelCerrar');
  const coleccionPanelHeader = document.getElementById('coleccionPanelHeader');
  let coleccionScrollAnterior = 0;

  function abrirColeccion(slug) {
    const col = COLECCIONES[slug];
    if (!col) return;

    document.getElementById('coleccionPanelEyebrow').textContent = col.eyebrow;
    document.getElementById('coleccionPanelTitulo').textContent = col.nombre;
    document.getElementById('coleccionPanelDesc').textContent = col.desc;
    coleccionPanelHeader.style.backgroundImage = `url('${col.imagen}')`;

    const productos = col.ids.map(id => PRODUCTOS.find(p => p.id === id)).filter(Boolean);
    coleccionPanelGrid.innerHTML = productos.map(crearTarjetaProducto).join('');

    requestAnimationFrame(() => {
      coleccionPanelGrid.querySelectorAll('.fade-in').forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i, 7) * 55}ms`;
        observer.observe(el);
      });
    });

    coleccionScrollAnterior = window.scrollY;
    document.body.style.overflow = 'hidden';
    coleccionPanel.hidden = false;
    coleccionPanelBackdrop.classList.add('activo');
    requestAnimationFrame(() => coleccionPanel.classList.add('abierto'));
    coleccionPanelCerrar.focus();
  }

  function cerrarColeccion() {
    coleccionPanel.classList.remove('abierto');
    coleccionPanelBackdrop.classList.remove('activo');
    document.body.style.overflow = '';
    coleccionPanel.addEventListener('transitionend', () => {
      coleccionPanel.hidden = true;
    }, { once: true });
  }

  document.getElementById('coleccionesGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-coleccion]');
    if (card) abrirColeccion(card.dataset.coleccion);
  });

  coleccionPanelCerrar.addEventListener('click', cerrarColeccion);
  coleccionPanelBackdrop.addEventListener('click', cerrarColeccion);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !coleccionPanel.hidden && coleccionPanel.classList.contains('abierto')) {
      cerrarColeccion();
    }
  });

  // Reusar el click del grid de productos dentro del panel
  coleccionPanelGrid.addEventListener('click', event => {
    const tarjeta = event.target.closest('.producto-card[data-id]');
    if (!tarjeta) return;
    const producto = PRODUCTOS.find(item => String(item.id) === tarjeta.dataset.id);
    if (producto && event.target.closest('.producto-agregar')) {
      if (window.matchMedia('(max-width: 640px)').matches) {
        abrirDetalleProducto(producto, tarjeta);
      } else {
        agregarAlCarrito(producto, Number(tarjeta.dataset.varianteSeleccionada || 0), tarjeta.dataset.colorSeleccionado);
      }
      event.stopPropagation();
      return;
    }
    const botonImagen = event.target.closest('[data-navegar-imagen]');
    if (producto && botonImagen) {
      actualizarImagenTarjeta(producto, tarjeta, Number(tarjeta.dataset.imagenSeleccionada || 0) + Number(botonImagen.dataset.navegarImagen));
      event.stopPropagation();
      return;
    }
    const filaVariante = event.target.closest('.variante-item');
    const botonSeleccion = event.target.closest('[data-select-variant], [data-select-color]');
    if (producto && filaVariante) {
      const indiceVariante = Number(filaVariante.dataset.idx);
      const variante = producto.variantes[indiceVariante];
      const color = botonSeleccion && botonSeleccion.hasAttribute('data-select-color')
        ? botonSeleccion.dataset.selectColor
        : (variante.coloresMarco.includes(tarjeta.dataset.colorSeleccionado) ? tarjeta.dataset.colorSeleccionado : variante.coloresMarco[0]);
      actualizarSeleccionProducto(tarjeta, producto, indiceVariante, color);
      event.stopPropagation();
      return;
    }
    if (event.target.closest('a, button, input, select, label')) return;
    if (producto) abrirDetalleProducto(producto, tarjeta);
  });


  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();

      const targetY = target.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  /* =============================
     PARALLAX HERO LEVE
     ============================= */
  const heroImg = document.querySelector('.hero-image-col img');
  const marcaImgs = document.querySelectorAll('.marca-img-wrap img');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const enableParallax = window.matchMedia('(min-width: 1024px)').matches && !reduceMotion.matches;

  if (heroImg && enableParallax) {
    let parallaxFrame = 0;

    const actualizarParallax = () => {
      parallaxFrame = 0;
      const scroll = window.pageYOffset;
      heroImg.style.transform = `translate3d(0, ${Math.min(scroll * 0.12, 90)}px, 0) scale(1.04)`;

      marcaImgs.forEach((img, indice) => {
        const rect = img.closest('.marca-imagenes').getBoundingClientRect();
        if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
          const desplazamiento = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * (indice % 2 ? 0.018 : -0.012);
          img.style.transform = `translate3d(0, ${desplazamiento}px, 0) scale(1.025)`;
        }
      });
    };

    const solicitarParallax = () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(actualizarParallax);
    };

    window.addEventListener('scroll', solicitarParallax, { passive: true });
    window.addEventListener('resize', solicitarParallax, { passive: true });
    actualizarParallax();
  }

  /* =============================
     CONTADORES ANIMADOS
     ============================= */
  function animateCounter(el, target, suffix = '') {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current) + suffix;
    }, 20);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-number[data-target]').forEach(el => {
          animateCounter(el, parseInt(el.dataset.target), el.dataset.suffix || '');
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) statsObserver.observe(statsBar);

});
