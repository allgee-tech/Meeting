(() => {
  const preferenceKey = 'meeting-theme';
  const legacyPreferenceKey = 'connectspace-theme';
  const root = document.documentElement;
  const colorMeta = () => document.querySelector('meta[name="theme-color"]');
  let preference = 'light';
  const themeIcon = (isDark) => `<svg class="premium-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${isDark
    ? '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>'
    : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'}</svg>`;

  try {
    const stored = localStorage.getItem(preferenceKey) ?? localStorage.getItem(legacyPreferenceKey);
    preference = stored === 'dark' ? 'dark' : 'light';
  } catch {}

  function syncToggles(scope = document) {
    scope.querySelectorAll('[data-theme-toggle]').forEach((toggle) => {
      const isDark = preference === 'dark';
      const label = toggle.querySelector('[data-theme-label]');
      const icon = toggle.querySelector('[data-theme-icon]');
      if (label) label.textContent = isDark ? 'Dark' : 'Light';
      if (icon) icon.innerHTML = themeIcon(isDark);
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.title = `Switch to ${isDark ? 'light' : 'dark'} theme`;
    });
  }

  function apply(nextPreference = preference, persist = false) {
    preference = nextPreference === 'dark' ? 'dark' : 'light';
    root.dataset.themePreference = preference;
    root.dataset.theme = preference;
    colorMeta()?.setAttribute('content', preference === 'dark' ? '#0B1020' : '#F8FAFC');
    syncToggles();

    if (persist) {
      try { localStorage.setItem(preferenceKey, preference); } catch {}
    }
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== preferenceKey && event.key !== legacyPreferenceKey) return;
    try {
      const externalPreference = event.key === preferenceKey
        ? event.newValue
        : (localStorage.getItem(preferenceKey) ?? event.newValue);
      apply(externalPreference);
    } catch { apply('light'); }
  });

  window.MeetingTheme = Object.freeze({
    get preference() { return preference; },
    get resolved() { return root.dataset.theme || 'light'; },
    set(nextPreference) { apply(nextPreference, true); },
    toggle() { apply(preference === 'dark' ? 'light' : 'dark', true); },
    sync: syncToggles,
  });

  apply(preference);
})();
