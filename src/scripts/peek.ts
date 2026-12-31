// A passage with a quote or a picture behind it (Peek.astro): opens when pointed at, on keyboard focus and on a tap.
// Without this script the box opens on hover and focus through base.css.
export function mount(peek: HTMLElement) {
  const word = peek.querySelector<HTMLElement>('.peek-word');
  const box = peek.querySelector<HTMLElement>('.peek-box');
  const block = peek.closest<HTMLElement>('p');
  if (!word || !box || !block) return;

  let closing = 0;
  // Opened by a click or a tap: stays until the next one, not only while the mouse is over it.
  let kept = false;

  // The box spans the paragraph and sits right under the passage, or above it when there is no room below.
  const place = () => {
    const lines = [...word.getClientRects()];
    const base = block.getBoundingClientRect().top;
    const first = lines[0];
    const last = lines[lines.length - 1];
    if (!first || !last) return;
    const above = last.bottom + box.offsetHeight > innerHeight && first.top > box.offsetHeight;
    box.toggleAttribute('data-above', above);
    box.style.top = `${above ? first.top - base - box.offsetHeight : last.bottom - base}px`;
  };

  const open = () => {
    clearTimeout(closing);
    place();
    peek.setAttribute('data-open', '');
    word.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    clearTimeout(closing);
    kept = false;
    peek.removeAttribute('data-open');
    word.setAttribute('aria-expanded', 'false');
  };
  const toggle = () => {
    if (kept) return close();
    open();
    kept = true;
  };

  peek.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') open();
  });
  // A moment to cross from the passage into the box.
  peek.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !kept) closing = window.setTimeout(close, 180);
  });
  word.addEventListener('click', toggle);
  word.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    toggle();
  });
  word.addEventListener('focus', () => {
    if (word.matches(':focus-visible')) open();
  });
  peek.addEventListener('focusout', (e) => {
    if (!peek.contains(e.relatedTarget as Node | null)) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && peek.hasAttribute('data-open')) close();
  });
  document.addEventListener('pointerdown', (e) => {
    if (kept && !peek.contains(e.target as Node)) close();
  });
  addEventListener('resize', () => {
    if (peek.hasAttribute('data-open')) place();
  });
}
