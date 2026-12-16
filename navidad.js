// JB MATES - Detalles navideños y cuenta regresiva del sorteo
(function () {
  // Desde el 7/1 (después de Reyes) la web vuelve sola a su estilo normal
  if (Date.now() >= new Date('2027-01-07T00:00:00-03:00').getTime()) {
    document.querySelectorAll('.navidad-adornos, .btn-sorteo-hero, #sorteo').forEach((el) => el.remove());
    return;
  }

  // Guirnalda de luces bajo el encabezado
  const header = document.querySelector('header');
  if (header) {
    const luces = document.createElement('div');
    luces.className = 'navidad-luces';
    luces.setAttribute('aria-hidden', 'true');
    const cantidad = Math.max(12, Math.round(window.innerWidth / 55));
    for (let i = 0; i < cantidad; i++) luces.appendChild(document.createElement('i'));
    header.appendChild(luces);
  }

  // Nieve suave (no se muestra si el usuario pidió menos movimiento)
  const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!menosMovimiento) {
    const nieve = document.createElement('div');
    nieve.className = 'navidad-nieve';
    nieve.setAttribute('aria-hidden', 'true');
    const copos = window.innerWidth < 600 ? 18 : 32;
    for (let i = 0; i < copos; i++) {
      const c = document.createElement('i');
      const tam = 2 + Math.random() * 3;
      c.style.width = c.style.height = tam + 'px';
      c.style.left = Math.random() * 100 + '%';
      c.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
      c.style.animationDuration = (10 + Math.random() * 12).toFixed(1) + 's';
      c.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
      c.style.setProperty('--deriva', (Math.random() * 80 - 40).toFixed(0) + 'px');
      nieve.appendChild(c);
    }
    document.body.appendChild(nieve);
  }

  // Cuenta regresiva: ganadores el 22/12 (hora de Argentina)
  const cuenta = document.getElementById('sorteoCuenta');
  if (cuenta) {
    const fin = new Date('2026-12-22T00:00:00-03:00').getTime();
    const actualizar = () => {
      const resta = fin - Date.now();
      if (resta <= 0) {
        cuenta.classList.add('terminado');
        const boton = document.getElementById('sorteoBoton');
        if (boton) boton.firstChild.textContent = 'Ver ganadores en Instagram ';
        cuenta.textContent = resta > -86400000
          ? '¡Hoy anunciamos a los ganadores! Seguinos en Instagram.'
          : '¡El sorteo ya se realizó! Mirá los ganadores en nuestro Instagram.';
        return;
      }
      const d = Math.floor(resta / 86400000);
      const h = Math.floor(resta / 3600000) % 24;
      const m = Math.floor(resta / 60000) % 60;
      cuenta.querySelector('[data-d]').textContent = d;
      cuenta.querySelector('[data-h]').textContent = String(h).padStart(2, '0');
      cuenta.querySelector('[data-m]').textContent = String(m).padStart(2, '0');
    };
    const timer = setInterval(actualizar, 30000);
    actualizar();
  }
})();
