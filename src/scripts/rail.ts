// Marks the station of the section being read. Without this script the rail is a plain list of links.
export function mount(rail: HTMLElement) {
  const stops = [...rail.querySelectorAll<HTMLAnchorElement>('.rail-stations a')]
    .map((link) => ({ link, section: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter((stop): stop is { link: HTMLAnchorElement; section: HTMLElement } => stop.section !== null);
  if (stops.length === 0) return;

  let current = -2;
  // The station the reader asked for, by a click or an address with #section, until they scroll on from there.
  // Without it a short section, or one too near the end of the page to reach the top, would light its neighbour.
  let pinned = -1;
  let pinnedAt: number | null = null;
  let queued = false;

  const update = () => {
    queued = false;
    if (pinned !== -1 && pinnedAt !== null && Math.abs(scrollY - pinnedAt) > 8) pinned = -1;
    // A section counts as being read once its heading has passed this line near the top of the window.
    const line = Math.min(innerHeight * 0.3, 200);
    let next = -1;
    stops.forEach((stop, i) => {
      if (stop.section.getBoundingClientRect().top <= line) next = i;
    });
    // A short last section never reaches the line: at the end of the page it is the one being read.
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) next = stops.length - 1;
    if (pinned !== -1) next = pinned;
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

  const pin = (hash: string) => {
    pinned = stops.findIndex((stop) => stop.link.hash === hash);
    pinnedAt = null;
    schedule();
    // The jump to the section happens right after the click: two frames later the page is where it took the reader.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        pinnedAt = scrollY;
      }),
    );
  };

  stops.forEach((stop) => stop.link.addEventListener('click', () => pin(stop.link.hash)));
  addEventListener('hashchange', () => pin(location.hash));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  // Opening an entry moves the sections below it.
  document.addEventListener('toggle', schedule, true);
  pin(location.hash);
}
