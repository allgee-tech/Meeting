(() => {
  const preferenceKey = 'meeting-theme';
  const legacyPreferenceKey = 'connectspace-theme';
  const root = document.documentElement;
  const colorMeta = () => document.querySelector('meta[name="theme-color"]');
  let preference = 'light';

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
      if (icon) icon.textContent = isDark ? '☾' : '☼';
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
