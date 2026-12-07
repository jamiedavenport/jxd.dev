/** Lowercases a name for use mid-sentence, keeping acronyms such as "MVP" and "AI". */
export function midSentence(name: string) {
  return name
    .split(" ")
    .map((word) => (/^[A-Z0-9]{2,}$/.test(word) ? word : word.toLowerCase()))
    .join(" ");
}

/** True for links that leave the site, including protocol-relative ones (`//host`). They open in a new tab. */
const isExternal = (href: string) => /^(?:https?:)?\/\//.test(href);

/** `target` and `rel` for a link that leaves the site, so it opens in a new tab; nothing otherwise. */
export const newTabAttrs = (href: string) =>
  isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** A list position as two digits, such as "01" for the first item. */
export const ordinal = (index: number) => String(index + 1).padStart(2, "0");

/** The accessible name of a scrolling table region, from its column headings. */
export const tableLabel = (headings: string[]) =>
  headings.length > 0 ? `Table: ${headings.join(", ")}` : "Table";
