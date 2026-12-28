document.querySelectorAll('.figure-button').forEach((button) => {
  button.addEventListener('click', () => {
    const figure = button.closest('.project-figure');
    const expanded = figure.classList.toggle('is-expanded');
    button.setAttribute('aria-label', `${expanded ? 'Shrink' : 'Enlarge'} figure: ${button.querySelector('img').alt}`);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.project-figure.is-expanded').forEach((figure) => {
      figure.classList.remove('is-expanded');
      const button = figure.querySelector('.figure-button');
      button.setAttribute('aria-label', `Enlarge figure: ${button.querySelector('img').alt}`);
    });
  }
});
