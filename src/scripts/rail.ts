// Marks the station of the section being read. Without this script the rail is a plain list of links.
export function mount(rail: HTMLElement) {
  const stops = [...rail.querySelectorAll<HTMLAnchorElement>('.rail-stations a')]
    .map((link) => ({ link, section: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter((stop): stop is { link: HTMLAnchorElement; section: HTMLElement } => stop.section !== null);
  if (stops.length === 0) return;

  let current = -2;
  let queued = false;

  const update = () => {
    queued = false;
    // A section counts as being read once its heading has passed the middle of the window.
    const middle = innerHeight / 2;
    let next = -1;
    stops.forEach((stop, i) => {
      if (stop.section.getBoundingClientRect().top <= middle) next = i;
    });
    // A short last section never reaches the middle: at the end of the page it is the one being read.
    const page = document.documentElement;
    if (scrollY > 0 && innerHeight + scrollY >= page.scrollHeight - 2) next = stops.length - 1;
    if (next === current) return;
    current = next;
    // Before the first section the reader is at the source.
    rail.toggleAttribute('data-at-source', next === -1);
    stops.forEach((stop, i) => {
      if (i === next) stop.link.setAttribute('aria-current', 'location');
      else stop.link.removeAttribute('aria-current');
    });
  };

  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  // Opening an entry moves the sections below it.
  document.addEventListener('toggle', schedule, true);
  update();
}
