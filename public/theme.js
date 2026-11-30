(() => {
  const preferenceKey = 'meeting-theme';
  const legacyPreferenceKey = 'connectspace-theme';
  const choices = new Set(['system', 'light', 'dark']);
  const root = document.documentElement;
  const colorMeta = () => document.querySelector('meta[name="theme-color"]');
  const systemPreference = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';

  try {
    const stored = localStorage.getItem(preferenceKey) ?? localStorage.getItem(legacyPreferenceKey);
    if (choices.has(stored)) preference = stored;
  } catch {}

  function syncSelectors(scope = document) {
    scope.querySelectorAll('[data-theme-selector]').forEach((selector) => {
      selector.value = preference;
    });
  }

  function apply(nextPreference = preference, persist = false) {
    preference = choices.has(nextPreference) ? nextPreference : 'system';
    const resolvedTheme = preference === 'system'
      ? (systemPreference.matches ? 'dark' : 'light')
      : preference;

    root.dataset.themePreference = preference;
    root.dataset.theme = resolvedTheme;
    colorMeta()?.setAttribute('content', resolvedTheme === 'dark' ? '#0B1020' : '#F8FAFC');
    syncSelectors();

    if (persist) {
      try { localStorage.setItem(preferenceKey, preference); } catch {}
    }
  }

  systemPreference.addEventListener('change', () => {
    if (preference === 'system') apply('system');
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== preferenceKey && event.key !== legacyPreferenceKey) return;
    try {
      const externalPreference = event.key === preferenceKey
        ? event.newValue
        : (localStorage.getItem(preferenceKey) ?? event.newValue);
      apply(choices.has(externalPreference) ? externalPreference : 'system');
    } catch { apply('system'); }
  });

  window.MeetingTheme = Object.freeze({
    get preference() { return preference; },
    get resolved() { return root.dataset.theme || 'light'; },
    set(nextPreference) { apply(nextPreference, true); },
    sync: syncSelectors,
  });

  apply(preference);
})();
