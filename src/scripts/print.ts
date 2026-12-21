// A printed page cannot be clicked: every entry opens for the print and closes again afterwards.
export function mount() {
  let opened: HTMLDetailsElement[] = [];
  addEventListener('beforeprint', () => {
    opened = [...document.querySelectorAll<HTMLDetailsElement>('details.entry:not([open])')];
    for (const entry of opened) entry.open = true;
  });
  addEventListener('afterprint', () => {
    for (const entry of opened) entry.open = false;
    opened = [];
  });
}
