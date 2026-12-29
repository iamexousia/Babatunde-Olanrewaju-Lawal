(() => {
  const root = document.documentElement;
  const storageKey = 'portfolio-theme';
  let preference;
  try { preference = localStorage.getItem(storageKey); } catch {}
  let toggle;

  function applyTheme() {
    const dark = preference !== 'light';
    root.dataset.theme = dark ? 'dark' : 'light';
    if (toggle) {
      const action = dark ? 'Switch to light mode' : 'Switch to dark mode';
      toggle.setAttribute('aria-label', action);
      toggle.title = action;
    }
  }

  applyTheme();
  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    preference = event.newValue;
    applyTheme();
  });
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    applyTheme();
    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(storageKey, preference); } catch {}
      applyTheme();
    });
  });
})();
