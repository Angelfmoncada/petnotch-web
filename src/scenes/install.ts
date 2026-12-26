import { $$, companion } from './stage';

/** Copiar una orden, o descargar el instalador. */
export function install() {
  const downloads = $$<HTMLAnchorElement>('.install .code a');
  // Desde Windows, el botón de instalar descarga sin pasar por los pasos. En un teléfono o en una Mac no serviría de nada.
  for (const button of /Windows NT/.test(navigator.userAgent) ? $$<HTMLAnchorElement>('[data-next]') : []) {
    button.href = downloads[0].href;
    button.addEventListener('click', () => { button.parentElement!.nextElementSibling!.textContent = button.dataset.next!; });
    downloads.push(button);
  }
  for (const link of downloads) link.addEventListener('click', () => companion.react());
  for (const button of $$<HTMLButtonElement>('[data-copy]')) {
    const words = button.textContent;
    let back = 0;
    button.addEventListener('click', async () => {
      await navigator.clipboard.writeText(button.dataset.copy!);
      button.textContent = button.dataset.copied!;
      companion.react();
      clearTimeout(back);
      back = window.setTimeout(() => { button.textContent = words; }, 2000);
    });
  }
}
