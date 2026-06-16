export function scrollToSection(id) {
  if (id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.history.replaceState(null, '', window.location.pathname);
}
