'use strict';
(() => {
  const scenes = [
    { title: 'Help Desk Montessori', role: 'Configuración, automatización y SLA', label: 'Mesa de ayuda', target: '#help-desk' },
    { title: 'Reservas de laboratorios', role: 'Desarrollo e integraciones', label: 'Gestión de horarios', target: '#laboratorios' },
    { title: 'AppControlFatiga', role: 'Interfaz, persistencia y pruebas', label: 'Aplicación Android', target: '#fatiga' }
  ];
  const next = document.querySelector('#scene-next');
  const previous = document.querySelector('#scene-prev');
  if (!next || !previous) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  function showScene(index) {
    current = (index + scenes.length) % scenes.length;
    const scene = scenes[current];
    document.querySelectorAll('[data-scene]').forEach((element, i) => {
      element.hidden = i !== current;
      if (i === current && !reduced.matches && element.animate) {
        element.getAnimations().forEach(animation => animation.cancel());
        element.animate([{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0)' }], {duration: 360, easing: 'cubic-bezier(.22,1,.36,1)'});
      }
    });
    document.querySelector('#scene-title').textContent = scene.title;
    document.querySelector('#scene-role').textContent = scene.role;
    document.querySelector('#screen-label').textContent = scene.label;
    document.querySelector('#scene-index').textContent = `${String(current + 1).padStart(2, '0')} / 03`;
    const link = document.querySelector('#scene-link');
    link.setAttribute('href', scene.target);
  }
  document.querySelector('#scene-link').addEventListener('click', () => {
    const project = document.querySelector(scenes[current].target);
    if (project && project.hidden) document.querySelector('[data-filter="all"]').click();
  });
  next.addEventListener('click', () => showScene(current + 1));
  previous.addEventListener('click', () => showScene(current - 1));
  // Native scrolling stays available. Only the illustrated laptop changes its pose.
  const laptop = document.querySelector('.laptop');
  let scheduled = false;
  function positionLaptop() {
    scheduled = false;
    if (reduced.matches || window.innerWidth < 701) {
      laptop.style.removeProperty('transform');
      return;
    }
    const progress = Math.min(1, Math.max(0, window.scrollY / 650));
    laptop.style.transform = `rotateX(${8 - progress * 6}deg) rotateY(${-15 + progress * 13}deg) rotateZ(${2 - progress * 2}deg) scale(${1 + progress * .035})`;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(positionLaptop); }
  }, { passive: true });
  window.addEventListener('resize', positionLaptop);
  reduced.addEventListener('change', positionLaptop);
})();
