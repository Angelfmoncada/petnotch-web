const repo = 'https://github.com/Tinoco06/PetNotch';
/** La versión de Windows que se descarga. Se cambia cuando la nueva ya está publicada: antes, el botón no lleva a nada. */
export const version = '0.1.0';
// Las pruebas leen los textos sin Astro: ahí no hay `env`.
const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');

/** Las cuatro páginas. Con `?mac` se queda en la de Mac aunque se venga desde Windows: ver Page.astro. */
export const pages = {
  en: { mac: `${base}/?mac`, windows: `${base}/windows/` },
  es: { mac: `${base}/es/?mac`, windows: `${base}/es/windows/` },
};

export const links = {
  repo,
  license: `${repo}/blob/main/LICENSE`,
  issues: `${repo}/issues`,
  alerts: `${repo}#task-alerts`,
  pets: `${repo}/blob/main/docs/LIVING_PETS.md`,
  petPacks: `${repo}/blob/main/windows/docs/PET_PACKS.md`,
  setup: `${repo}/releases/download/windows-v${version}/PetNotch-Setup-x64.exe`,
  release: `${repo}/releases/tag/windows-v${version}`,
  warning: `${repo}/blob/main/windows/docs/TROUBLESHOOTING.md#windows-says-that-it-protected-your-pc`,
  build: `${repo}/blob/main/windows/docs/ONBOARDING.md`,
  measures: `${repo}/blob/main/windows/docs/PERFORMANCE.md`,
  tinoco: 'https://github.com/Tinoco06',
  angel: 'https://github.com/Angelfmoncada',
};
