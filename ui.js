const selector = document.querySelector('.selector');
if (selector) {
  document.addEventListener('click', (event) => {
    if (selector.open && !selector.contains(event.target)) selector.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selector.open) {
      selector.open = false;
      selector.querySelector('summary').focus();
    }
  });
}

