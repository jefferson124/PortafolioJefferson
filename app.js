'use strict';
const filterBar = document.querySelector('.filter-bar');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('.project')];
const filterStatus = document.querySelector('#filter-status');

function applyFilter(category) {
  let count = 0;
  for (const project of projects) {
    const visible = category === 'all' || project.dataset.category === category;
    project.hidden = !visible;
    if (visible) count++;
  }
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  filterStatus.textContent = `${count} ${count === 1 ? 'proyecto' : 'proyectos'}`;
}

for (const button of filterButtons) {
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
}
filterBar.hidden = false;

function revealHashProject() {
  const project = projects.find(item => `#${item.id}` === window.location.hash);
  if (project && project.hidden) {
    applyFilter('all');
    requestAnimationFrame(() => project.scrollIntoView());
  }
}
window.addEventListener('hashchange', revealHashProject);
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', () => {
    const target = projects.find(item => `#${item.id}` === link.getAttribute('href'));
    if (target && target.hidden) applyFilter('all');
  });
}
revealHashProject();
