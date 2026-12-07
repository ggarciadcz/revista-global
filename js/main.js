// Desplegables de la barra superior (cuenta e idiomas): uno abierto a la vez,
// se cierran al hacer clic fuera o con Escape
(function () {
  var ds = document.querySelectorAll('.idiomas');
  if (!ds.length) return;
  ds.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) ds.forEach(function (o) { if (o !== d) o.removeAttribute('open'); });
    });
  });
  document.addEventListener('click', function (e) {
    ds.forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') ds.forEach(function (d) { d.removeAttribute('open'); });
  });
})();

// Pestañas de "Explora por sección" (WAI-ARIA: flechas, Inicio y Fin)
(function () {
  var cont = document.querySelector('[data-pestanas]');
  if (!cont) return;
  var tabs = Array.prototype.slice.call(cont.querySelectorAll('[role="tab"]'));
  function activar(tab, enfocar) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (enfocar) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { activar(t, false); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') n = tabs[0];
      else if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); activar(n, true); }
    });
  });
})();

// Carruseles (videos y artículos): las flechas desplazan de a una tarjeta y se desactivan en los extremos
(function () {
  document.querySelectorAll('[data-videos], [data-autores]').forEach(function (pista) {
    var flechas = pista.closest('section').querySelectorAll('.videos__flecha');
    function paso() { return pista.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(pista).columnGap || 24); }
    function estado() {
      flechas[0].disabled = pista.scrollLeft <= 2;
      flechas[1].disabled = pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 2;
    }
    flechas.forEach(function (f) {
      f.addEventListener('click', function () { pista.scrollBy({ left: paso() * Number(f.dataset.dir) }); });
    });
    pista.addEventListener('scroll', estado, { passive: true });
    window.addEventListener('resize', estado);
    estado();
  });
})();

// Lightbox de video: las tarjetas siguen siendo enlaces a YouTube (sin JS funcionan igual);
// con JS se abre el reproductor incrustado. Se cierra con la X, Escape o clic fuera.
(function () {
  var caja = document.getElementById('lightbox-video');
  if (!caja || !caja.showModal) return;
  var marco = caja.querySelector('iframe');
  function cerrar() { caja.close(); }
  document.querySelectorAll('.video').forEach(function (tarjeta) {
    tarjeta.addEventListener('click', function (e) {
      var id = new URL(tarjeta.href).searchParams.get('v');
      if (!id) return;
      e.preventDefault();
      marco.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      caja.showModal();
    });
  });
  caja.querySelector('.lightbox__cerrar').addEventListener('click', cerrar);
  caja.addEventListener('click', function (e) { if (e.target === caja) cerrar(); });
  caja.addEventListener('close', function () { marco.src = 'about:blank'; });
})();

// Buscador avanzado: abrir y cerrar el panel de filtros
(function () {
  var boton = document.getElementById('boton-filtros');
  var panel = document.getElementById('panel-filtros');
  if (!boton || !panel) return;
  boton.addEventListener('click', function () {
    var abierto = boton.getAttribute('aria-expanded') === 'true';
    boton.setAttribute('aria-expanded', abierto ? 'false' : 'true');
    panel.hidden = abierto;
    boton.firstElementChild.textContent = abierto ? 'Mostrar filtros' : 'Cerrar filtros';
  });
})();

// Página de videos: la miniatura se cambia por el reproductor al hacer clic
(function () {
  document.querySelectorAll('.video-ficha__marco').forEach(function (m) {
    m.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + m.dataset.id + '?autoplay=1&rel=0';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.title = m.getAttribute('aria-label').replace('Reproducir: ', '');
      var div = document.createElement('div');
      div.className = m.className; div.style.cursor = 'default';
      div.appendChild(f);
      m.replaceWith(div);
    });
  });
})();
