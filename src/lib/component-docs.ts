// Documentation for the /studio/components/ page, read from each component's own source at build
// time: its opening comment, its Props type and how many files use it. Nothing here ships to the browser.
import { isShowcase, source, sourceFiles } from "@/lib/source";

/** Every documentable file, as a path inside src, such as "components/Button.astro". */
export const componentFiles = Object.keys(source)
  .filter((path) => /^(components\/.+\.(astro|tsx)|layouts\/[^/]+\.astro)$/.test(path))
  .filter((path) => !isShowcase(path))
  .toSorted();

/** The code before the first closing `---`, or the whole file for TSX. */
const frontmatter = (text: string) => text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? text;

/** The first run of `//` comment lines, joined into one paragraph. */
function openingComment(code: string) {
  const lines = code.split("\n");
  const start = lines.findIndex((line) => line.trim().startsWith("//"));
  if (start === -1) {
    return undefined;
  }
  const run = [];
  for (const line of lines.slice(start)) {
    if (!line.trim().startsWith("//")) {
      break;
    }
    run.push(line.trim().replace(/^\/\/\s?/, ""));
  }
  return run.join(" ");
}

/** The full `type Props = …;` declaration, matching braces so nested types stay whole. */
function propsType(code: string) {
  const start = code.indexOf("type Props =");
  if (start === -1) {
    return undefined;
  }
  let depth = 0;
  for (let i = start; i < code.length; i++) {
    const char = code[i];
    if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
    } else if (char === ";" && depth === 0) {
      return code.slice(start, i + 1);
    }
  }
  return undefined;
}

/** How many other files import this one. */
function usage(path: string) {
  const name = path.replace(/\.(astro|tsx)$/, "");
  const pattern = new RegExp(`@/${name.replace(/[/[\]]/g, "\\$&")}(?:\\.astro)?["']`);
  return sourceFiles.filter((file) => file.path !== path && pattern.test(file.text)).length;
}

export function docFor(path: string) {
  const text = source[path];
  if (text === undefined) {
    throw new Error(`No component at src/${path}`);
  }
  const code = frontmatter(text);
  return {
    path,
    name:
      path
        .split("/")
        .at(-1)
        ?.replace(/\.(astro|tsx)$/, "") ?? path,
    comment: openingComment(code),
    props: propsType(code),
    uses: usage(path),
  };
}
