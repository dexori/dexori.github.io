(() => {
  const links = Array.from(document.querySelectorAll('#navigation a'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let pending = false;

  function updateNavigation() {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    let activeIndex = 0;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= offset + 2) activeIndex = index;
    });
    links.forEach((link, index) => {
      if (index === activeIndex) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pending = false;
  }

  function scheduleUpdate() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(updateNavigation);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  updateNavigation();
  document.getElementById('year').textContent = new Date().getFullYear();
})();
