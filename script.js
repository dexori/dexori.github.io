(() => {
  const storageKey = 'dexori-site-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;

  let preference;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {
    // The system preference is available when storage is disabled.
  }

  function applyPreference() {
    if (preference) root.dataset.theme = preference;
    else delete root.dataset.theme;
  }

  applyPreference();

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    const label = button.querySelector('.theme-label');
    const plot = document.querySelector('.plot-visual source');
    const plotLink = document.querySelector('.plot-link');
    const meta = [...document.querySelectorAll('meta[name="theme-color"]')];

    function renderTheme() {
      applyPreference();
      const effective = preference || (systemTheme.matches ? 'dark' : 'light');
      const next = effective === 'dark' ? 'light' : 'dark';

      label.textContent = next === 'dark' ? 'Dark' : 'Light';
      button.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      plot.media = effective === 'dark' ? 'all' : 'not all';
      plotLink.href = 'assets/grasp-timing-blue-' + effective + '.webp';
      meta.forEach((entry, index) => {
        entry.media = (index === 1 ? effective === 'dark' : effective === 'light') ? 'all' : 'not all';
      });
    }

    button.addEventListener('click', () => {
      const effective = preference || (systemTheme.matches ? 'dark' : 'light');
      preference = effective === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // The current page still applies the explicit preference.
      }
      renderTheme();
    });

    systemTheme.addEventListener('change', renderTheme);
    renderTheme();
    button.hidden = false;
    document.getElementById('year').textContent = new Date().getFullYear();
  });
})();
