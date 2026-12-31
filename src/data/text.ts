// Running text as data: shared by the legal pages and the notes, rendered by RichText.astro.

export interface Link {
  text: string;
  href: string;
}

/** A passage that shows a quote or a picture (`peeks` in src/data/notes.ts) when pointed at. */
export interface PeekRef {
  text: string;
  peek: string;
}

// A part of a paragraph: text, a link or a passage with a quote or a picture behind it.
export type Inline = string | Link | PeekRef;
// A line break inside a paragraph (an address) is a "\n".
export type Paragraph = string | Inline[];
export type Block = Paragraph | { list: Paragraph[] } | { fork: Paragraph[] } | { clips: string[] };
