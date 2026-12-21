type Role = 'user' | 'assistant';
interface Message {
  role: Role;
  content: string;
}

const STORE = 'chat';

export function mount(root: HTMLElement) {
  const toggle = root.querySelector<HTMLButtonElement>('[data-chat-toggle]')!;
  const panel = root.querySelector<HTMLElement>('[data-chat-panel]')!;
  const close = root.querySelector<HTMLButtonElement>('[data-chat-close]')!;
  const log = root.querySelector<HTMLElement>('[data-chat-log]')!;
  const form = root.querySelector<HTMLFormElement>('form')!;
  const input = form.querySelector<HTMLTextAreaElement>('textarea')!;
  const send = form.querySelector<HTMLButtonElement>('button')!;
  const lang = root.dataset.lang;
  const text = {
    error: root.dataset.error ?? '',
    limit: root.dataset.limit ?? '',
    you: root.dataset.you ?? '',
    assistant: root.dataset.assistant ?? '',
  };

  const touch = matchMedia('(pointer: coarse)');
  const sheet = matchMedia('(max-width: 720px)');
  const view = window.visualViewport;

  let messages: Message[] = [];
  let open = false;
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE) ?? 'null');
    if (saved && Array.isArray(saved.messages)) {
      messages = saved.messages;
      open = saved.open === true;
    }
  } catch {}

  const save = () => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ messages, open }));
    } catch {}
  };

  const scroll = () => {
    log.scrollTop = log.scrollHeight;
  };

  const bubble = (role: Role, content = '') => {
    const p = document.createElement('p');
    p.className = `msg ${role}`;
    const label = document.createElement('span');
    label.className = 'who';
    label.textContent = role === 'user' ? text.you : text.assistant;
    p.append(label, document.createTextNode(content));
    log.append(p);
    scroll();
    return p;
  };

  // A line from the site, not an answer: a question that did not get through. It leaves with the next question.
  let notice: HTMLElement | null = null;
  const note = (content: string) => {
    notice?.remove();
    notice = document.createElement('p');
    notice.className = 'msg notice';
    notice.textContent = content;
    log.append(notice);
    scroll();
  };

  // Phones: the sheet covers exactly the visible area, so the message field sits on top of the on-screen keyboard.
  const fit = () => {
    const fitted = open && sheet.matches && view;
    if (fitted && Math.abs(view.scale - 1) > 0.01) return;
    panel.style.height = fitted ? `${view.height}px` : '';
    panel.style.top = fitted ? `${view.offsetTop}px` : '';
  };

  // Phones: the button leaves the text alone while the reader scrolls down, and comes back on the way up
  // and at the end of the page, where the footer keeps its corner free.
  let lastY = scrollY;
  const away = (next: boolean) => root.classList.toggle('is-away', next);
  const follow = () => {
    const y = scrollY;
    if (!sheet.matches || open) {
      away(false);
    } else if (innerHeight + y >= document.documentElement.scrollHeight - 24) {
      away(false);
    } else if (y > lastY + 8) {
      away(true);
    } else if (y < lastY - 8) {
      away(false);
    } else {
      // Too small a move to mean a direction: keep measuring from where the last one ended.
      return;
    }
    lastY = y;
  };

  // Phones: the page under the sheet is taken out of the layout (Chat.astro); closing puts it back where it was.
  let covered = false;
  let pageY = 0;
  const cover = () => {
    const next = open && sheet.matches;
    if (next === covered) return;
    covered = next;
    if (covered) pageY = scrollY;
    document.documentElement.classList.toggle('chat-open', covered);
    if (!covered) {
      scrollTo(0, pageY);
      // Coming back to where the reader was is not scrolling down.
      lastY = scrollY;
    }
  };

  const setOpen = (next: boolean) => {
    open = next;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    root.classList.toggle('is-open', open);
    away(false);
    cover();
    save();
    fit();
    if (open) {
      scroll();
      input.focus();
    }
  };

  const setBusy = (busy: boolean) => {
    input.disabled = busy;
    send.disabled = busy;
    root.classList.toggle('is-busy', busy);
  };

  const ask = async (content: string) => {
    messages.push({ role: 'user', content });
    const asked = bubble('user', content);
    save();
    setBusy(true);
    const reply = bubble('assistant');
    reply.classList.add('pending');
    const node = reply.lastChild as Text;
    // The question goes back into the field, so asking again is one key press.
    const fail = (message: string) => {
      messages.pop();
      save();
      asked.remove();
      reply.remove();
      note(message);
      input.value = content;
    };
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, messages }),
      });
      if (!res.ok || !res.body) {
        fail(res.status === 429 ? text.limit : text.error);
        return;
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        reply.classList.remove('pending');
        node.data += value;
        scroll();
      }
      if (node.data) {
        messages.push({ role: 'assistant', content: node.data });
        save();
      } else {
        fail(text.error);
      }
    } catch {
      fail(text.error);
    } finally {
      reply.classList.remove('pending');
      setBusy(false);
      // On a touch screen this would bring the keyboard back up over the answer.
      if (open && !touch.matches) input.focus();
    }
  };

  for (const m of messages) bubble(m.role, m.content);
  setOpen(open);

  view?.addEventListener('resize', () => {
    fit();
    scroll();
  });
  view?.addEventListener('scroll', fit);
  sheet.addEventListener('change', () => {
    cover();
    fit();
    follow();
  });
  addEventListener('scroll', follow, { passive: true });
  // Reached with the keyboard while it is away, the button comes back.
  toggle.addEventListener('focus', () => away(false));

  toggle.addEventListener('click', () => setOpen(!open));
  close.addEventListener('click', () => {
    setOpen(false);
    toggle.focus();
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      toggle.focus();
    }
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const content = input.value.trim().slice(0, Number(input.maxLength) || 1000);
    if (!content || input.disabled) return;
    notice?.remove();
    notice = null;
    input.value = '';
    void ask(content);
  });
}
