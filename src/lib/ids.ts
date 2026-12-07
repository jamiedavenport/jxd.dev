// Ids unique across a build, for SVG patterns and other elements that need one. A running count keeps
// the HTML the same from build to build, where random ids would change it every time.
let count = 0;

export const uniqueId = (prefix: string) => `${prefix}${(count += 1)}`;
