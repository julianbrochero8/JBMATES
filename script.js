// Efecto parallax suave en la portada
document.addEventListener('DOMContentLoaded', () => {
  const fondo = document.querySelector('.hero-img-hd');
  const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fondo || menosMovimiento) return;

  let pendiente = false;
  const mover = () => {
    pendiente = false;
    // Fuera de la portada no hace falta seguir moviendo la imagen
    const y = Math.max(0, Math.min(window.scrollY, window.innerHeight));
    fondo.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
  };
  window.addEventListener('scroll', () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(mover); }
  }, { passive: true });
  mover();
});
