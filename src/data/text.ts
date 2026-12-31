// Running text as data: shared by the legal pages and the notes, rendered by RichText.astro.

export interface Link {
  text: string;
  href: string;
}

/** A passage that shows a quote from an agent's chain of thought (src/data/notes.ts) when pointed at. */
export interface CotRef {
  text: string;
  cot: string;
}

// A part of a paragraph: text, a link or a passage with a quote behind it.
export type Inline = string | Link | CotRef;
// A line break inside a paragraph (an address) is a "\n".
export type Paragraph = string | Inline[];
export type Block = Paragraph | { list: Paragraph[] } | { fork: Paragraph[] } | { clips: string[] };
