// Decodes HTML entities in text read from built pages or rendered markup. Plain TypeScript with no
// path aliases, so the scripts and the og-images integration can load it too.

const named: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

/** Text with named, decimal and hex entities replaced by their characters. Unknown names stay. */
export function decodeEntities(text: string) {
  return text.replaceAll(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, code: string) => {
    if (code.startsWith("#")) {
      const hex = code[1] === "x" || code[1] === "X";
      const point = Number.parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
      // Out of range code points would throw; leave them as written.
      return point <= 0x10ffff ? String.fromCodePoint(point) : all;
    }
    return named[code.toLowerCase()] ?? all;
  });
}
