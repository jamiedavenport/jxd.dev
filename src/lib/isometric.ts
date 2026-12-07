// Isometric line drawings for the colour panels. Each drawing is projected and fitted
// into a viewBox at build time, so the page ships plain SVG paths and no runtime code.

/** A point in isometric space: x and y on the ground, z up. */
export type P3 = [number, number, number];
/** `panel` fills a face with the panel's halftone; `accent` fills it solid in the line colour. */
type Fill = "panel" | "accent";
type Line = { pts: P3[]; closed?: boolean; dashed?: boolean; fill?: Fill };

export type DrawnLine = { d: string; dashed?: boolean; fill?: Fill };

/** The box every drawing is fitted to, and the viewBox panels draw it in. */
export const drawingBox = { width: 400, height: 300 } as const;

/** cos 30°, the isometric scale across the page. */
export const COS30 = Math.cos(Math.PI / 6);
/** A point in isometric space, projected onto the page. */
export const project = ([x, y, z]: P3): [number, number] => [(x - y) * COS30, (x + y) * 0.5 - z];

/** An SVG path through projected points, to one decimal place. `closed` joins the last to the first. */
export const pathThrough = (points: [number, number][], closed = false) =>
  `M${points.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L")}${closed ? " Z" : ""}`;

function fit(lines: Line[], { width, height } = drawingBox, pad = 52): DrawnLine[] {
  const points = lines.flatMap((line) => line.pts.map(project));
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [minX, maxX, minY, maxY] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const scale = Math.min((width - 2 * pad) / (maxX - minX), (height - 2 * pad) / (maxY - minY));
  const offsetX = (width - (maxX - minX) * scale) / 2 - minX * scale;
  const offsetY = (height - (maxY - minY) * scale) / 2 - minY * scale;

  return lines.map((line) => ({
    d: pathThrough(
      line.pts.map((p) => {
        const [a, b] = project(p);
        return [a * scale + offsetX, b * scale + offsetY];
      }),
      line.closed,
    ),
    dashed: line.dashed,
    fill: line.fill,
  }));
}

type BoxOptions = { hatch?: number; dashed?: boolean; accent?: boolean };

function box(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  options: BoxOptions = {},
): Line[] {
  if (options.dashed) {
    const corner = (dx: number, dy: number, dz: number): P3 => [x + dx * w, y + dy * d, z + dz * h];
    const edges: [P3, P3][] = [
      [corner(0, 0, 0), corner(1, 0, 0)],
      [corner(1, 0, 0), corner(1, 1, 0)],
      [corner(1, 1, 0), corner(0, 1, 0)],
      [corner(0, 1, 0), corner(0, 0, 0)],
      [corner(0, 0, 1), corner(1, 0, 1)],
      [corner(1, 0, 1), corner(1, 1, 1)],
      [corner(1, 1, 1), corner(0, 1, 1)],
      [corner(0, 1, 1), corner(0, 0, 1)],
      [corner(0, 0, 0), corner(0, 0, 1)],
      [corner(1, 0, 0), corner(1, 0, 1)],
      [corner(1, 1, 0), corner(1, 1, 1)],
      [corner(0, 1, 0), corner(0, 1, 1)],
    ];
    return edges.map(([a, b]) => ({ pts: [a, b], dashed: true }));
  }

  const fill = options.accent ? "accent" : "panel";
  const faces: Line[] = [
    {
      pts: [
        [x, y, z + h],
        [x + w, y, z + h],
        [x + w, y + d, z + h],
        [x, y + d, z + h],
      ],
      closed: true,
      fill,
    },
    {
      pts: [
        [x, y + d, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x, y + d, z + h],
      ],
      closed: true,
      fill,
    },
    {
      pts: [
        [x + w, y, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x + w, y, z + h],
      ],
      closed: true,
      fill,
    },
  ];
  const hatch: Line[] = [];
  for (let k = 1; k < (options.hatch ?? 0); k++) {
    const zk = z + (h * k) / (options.hatch ?? 1);
    hatch.push({
      pts: [
        [x, y + d, zk],
        [x + w, y + d, zk],
      ],
    });
  }
  return [...faces, ...hatch];
}

/** A plain line between points, such as a connector or a track. */
const link = (pts: P3[], dashed = false): Line => ({ pts, dashed });

/**
 * A position laid level across the panel: `u` runs left to right with x + y constant, so a row of
 * boxes reads as a line instead of a diagonal. `size` centres a box of that size on the point.
 */
const along = (u: number, size = 0): [number, number] => [
  4 + u / 2 - size / 2,
  4 - u / 2 - size / 2,
];

/** The point at the middle of a square box's footprint, at height z. */
const centreOf = ([x, y]: [number, number], size: number, z: number): P3 => [
  x + size / 2,
  y + size / 2,
  z,
];

/** Boxes sorted back to front, so nearer faces paint over farther ones. */
const byDepth = <T extends { x: number; y: number; z?: number }>(items: T[]) =>
  items.toSorted((a, b) => a.x + a.y - (b.x + b.y) || (a.z ?? 0) - (b.z ?? 0));

const grid3 = [0, 1, 2]
  .flatMap((gx) => [0, 1, 2].map((gy) => [gx, gy] as const))
  .toSorted((a, b) => a[0] + a[1] - (b[0] + b[1]));

export const drawings = {
  slabs: fit([0, 1, 2].flatMap((i) => box(0, i * 2.6, 0, 7, 1.1, 6, { hatch: 16 }))),
  promote: fit([
    ...box(0, 0, 0, 3, 3, 3, { dashed: true }),
    ...box(5.2, 0, 0, 3, 3, 3, { hatch: 9 }),
  ]),
  stairs: fit(
    [0, 1, 2, 3, 4].flatMap((i) =>
      box(i * 1.5, 0, 0, 1.5, 5, 0.9 + i * 1.15, { hatch: 3 + i * 2 }),
    ),
  ),
  team: fit(
    grid3.flatMap(([gx, gy]) =>
      box(gx * 2.3, gy * 2.3, 0, 1.4, 1.4, 1.4, { accent: gx === 1 && gy === 1 }),
    ),
  ),
  stack: fit([
    ...box(0, 0, 0, 9, 4, 0.8, { hatch: 2 }),
    ...[0, 1, 2].flatMap((i) => box(0.9 + i * 2.8, 1.2, 0.8, 1.6, 1.6, 1.6, { accent: i === 1 })),
  ]),
  page: fit([
    ...box(0, 0, 0, 8, 0.4, 5.6, { hatch: 8 }),
    ...box(0.7, 0.4, 0.7, 2.4, 0.5, 0.8, { accent: true }),
  ]),
  portrait: fit([
    ...box(0, 0, 0, 6, 6, 0.8, { hatch: 2 }),
    ...box(1.6, 1.6, 0.8, 2.8, 2.8, 2.8, { hatch: 6 }),
    ...box(2.3, 2.3, 3.6, 1.4, 1.4, 1.4, { accent: true }),
  ]),
  // MVP: a tower on a base, with a solid block lifting off the top.
  launch: fit([
    ...box(0, 0, 0, 6, 6, 0.6, { hatch: 2 }),
    ...box(2, 2, 0.6, 2, 2, 3.4, { hatch: 8 }),
    link(
      [
        [3, 3, 4],
        [3, 3, 5.1],
      ],
      true,
    ),
    ...box(2.4, 2.4, 5.1, 1.2, 1.2, 1.2, { accent: true }),
  ]),
  // Rescue: a wall of blocks laid level across the panel with one gap, and the missing block
  // dropping back into place.
  repair: fit(
    (() => {
      const size = 1.5;
      const block = (u: number, z: number, options: BoxOptions) => {
        const [x, y] = along(u);
        return box(x, y, z, size, size, size, options);
      };
      const slots = [-3.4, -1.7, 0, 1.7, 3.4];
      return [
        ...slots.flatMap((u) => block(u, 0, { hatch: 3 })),
        ...slots.filter((u) => u !== 0).flatMap((u) => block(u, size, { hatch: 3 })),
        ...block(0, size, { dashed: true }),
        link(
          [
            [along(0)[0] + size / 2, along(0)[1] + size / 2, size * 2.1],
            [along(0)[0] + size / 2, along(0)[1] + size / 2, size * 2.7],
          ],
          true,
        ),
        ...block(0, size * 2.8, { accent: true }),
      ];
    })(),
  ),
  // Startups: one small solid cube on a wide base, inside the outline of what it grows into.
  seed: fit([
    ...box(0, 0, 0, 7, 7, 0.5, { hatch: 2 }),
    ...box(2.9, 2.9, 0.5, 1.2, 1.2, 1.2, { accent: true }),
    ...box(2, 2, 0.5, 3, 3, 3, { dashed: true }),
  ]),
  // Enterprises: a tall hatched building, with a small fast block on its annex.
  tower: fit([
    ...box(0, 0, 0, 3, 3, 7, { hatch: 14 }),
    ...box(3.4, 0, 0, 2.6, 3, 1.6, { hatch: 3 }),
    ...box(4.1, 0.9, 1.6, 1.2, 1.2, 1.2, { accent: true }),
  ]),
  // London: two towers joined by a road deck and a high walkway, like Tower Bridge.
  bridge: fit([
    ...box(0, 0, 0, 1.4, 1.4, 5.2, { hatch: 10 }),
    ...box(1.4, 0.2, 1.6, 4.6, 1, 0.4),
    ...box(1.4, 0.2, 4.1, 4.6, 1, 0.4, { accent: true }),
    ...box(6, 0, 0, 1.4, 1.4, 5.2, { hatch: 10 }),
  ]),
  // Leeds: carriages on a track, the engine solid, two hours from London.
  rail: fit([
    ...box(-0.6, 0, 0, 11, 1.6, 0.3),
    ...[0, 1, 2].flatMap((i) =>
      box(0.4 + i * 3.2, 0.2, 0.3, 2.9, 1.2, 1.3, i === 2 ? { accent: true } : { hatch: 3 }),
    ),
  ]),
  // Remote: cubes spread out and linked by dashed lines to a solid centre.
  network: fit([
    ...(
      [
        [0, 0],
        [4.4, 0],
        [0, 4.4],
        [4.4, 4.4],
      ] as const
    ).map(
      ([x, y]): Line =>
        link(
          [
            [2.8, 2.8, 0.6],
            [x + 0.6, y + 0.6, 0.6],
          ],
          true,
        ),
    ),
    ...byDepth([
      { x: 0, y: 0, accent: false },
      { x: 4.4, y: 0, accent: false },
      { x: 2.2, y: 2.2, accent: true },
      { x: 0, y: 4.4, accent: false },
      { x: 4.4, y: 4.4, accent: false },
    ]).flatMap(({ x, y, accent }) =>
      box(x, y, 0, 1.2, 1.2, 1.2, accent ? { accent } : { hatch: 3 }),
    ),
  ]),
  // Companies House: filing cabinets of company records, one drawer pulled out.
  cabinet: fit([
    ...box(0, 0, 0, 3, 3, 6, { hatch: 3 }),
    ...box(3.4, 0, 0, 3, 3, 6, { hatch: 3 }),
    ...box(0.25, 3, 4.2, 2.5, 1.8, 1.5, { accent: true }),
  ]),
  // Icons: a grid of flat tiles, one raised and solid.
  tiles: fit(
    byDepth(
      [0, 1, 2, 3].flatMap((i) =>
        [0, 1, 2, 3].map((j) => ({ x: i * 1.6, y: j * 1.6, raised: i === 2 && j === 1 })),
      ),
    ).flatMap(({ x, y, raised }) =>
      raised ? box(x, y, 0, 1.2, 1.2, 0.9, { accent: true }) : box(x, y, 0, 1.2, 1.2, 0.25),
    ),
  ),
  // TypeScript: a solid block inside the dashed outline of its type.
  nested: fit([
    ...box(1, 1, 0, 3, 3, 3, { hatch: 6 }),
    ...box(1.9, 1.9, 3, 1.2, 1.2, 1.2, { accent: true }),
    ...box(0, 0, 0, 5, 5, 5, { dashed: true }),
  ]),
  // React: a component tree, one parent, two children and four leaves, joined by lines. Positions
  // run across the panel (constant x + y), so the tree reads level, left to right.
  tree: fit(
    (() => {
      const top = (u: number, size: number, z: number): P3 => {
        const [x, y] = along(u, size);
        return [x + size / 2, y + size / 2, z];
      };
      const parent = { u: 0, z: 4, size: 1.4 };
      const children = [-3, 3].map((u) => ({ u, z: 2, size: 1.3 }));
      const leaves = [-4.5, -1.5, 1.5, 4.5].map((u) => ({ u, z: 0, size: 1.1 }));
      const links = [
        ...children.map((child) =>
          link([top(parent.u, parent.size, parent.z), top(child.u, child.size, child.z + 1)]),
        ),
        ...leaves.map((leaf) => {
          const child = leaf.u < 0 ? children[0] : children[1];
          return link([top(child?.u ?? 0, 1.3, 2), top(leaf.u, leaf.size, leaf.z + 0.9)]);
        }),
      ];
      const block = (
        { u, z, size }: { u: number; z: number; size: number },
        options: BoxOptions,
      ) => {
        const [x, y] = along(u, size);
        return box(x, y, z, size, size, z === 0 ? 0.9 : 1, options);
      };
      return [
        ...links,
        ...leaves.flatMap((leaf) => block(leaf, { hatch: 2 })),
        ...children.flatMap((child) => block(child, { hatch: 3 })),
        ...block(parent, { accent: true }),
      ];
    })(),
  ),
  // Astro: low islands on a flat sea, one of them solid: the interactive island.
  islands: fit([
    ...box(0, 0, 0, 9, 7, 0.3),
    ...byDepth([
      { x: 1, y: 1, w: 1.6, d: 1.6, h: 0.9 },
      { x: 5, y: 1.4, w: 2, d: 1.4, h: 1.6 },
      { x: 2.2, y: 4.4, w: 1.4, d: 1.4, h: 0.6 },
      { x: 6, y: 4.6, w: 1.4, d: 1.4, h: 1.4, accent: true },
    ]).flatMap(({ x, y, w, d, h, accent }) =>
      box(x, y, 0.3, w, d, h, accent ? { accent } : { hatch: 3 }),
    ),
  ]),
  // Rust: shipping crates (Rust packages are crates), stacked, the newest one solid.
  crates: fit([
    ...box(0, 0, 0, 3, 3, 2.2, { hatch: 4 }),
    ...box(3.4, 0, 0, 3, 3, 2.2, { hatch: 4 }),
    ...box(1.7, 0, 2.2, 3, 3, 2.2, { hatch: 4 }),
    ...box(2.6, 3.3, 0, 1.6, 1.6, 1.6, { accent: true }),
  ]),
  // Swift: a laptop and a phone, side by side, the phone solid.
  devices: fit([
    ...box(0, 0, 0.3, 5, 0.3, 3.2, { hatch: 6 }),
    ...box(0, 0, 0, 5, 3.4, 0.3),
    ...box(6, 1.4, 0, 1.6, 0.35, 3, { accent: true }),
  ]),
  // Claude: message blocks stacked and staggered like a conversation, the newest reply solid.
  chat: fit(
    [0, 1, 2].flatMap((i) => {
      const [x, y] = along(i % 2 === 0 ? -1.2 : 1.2, 0);
      return box(x, y, i * 1.4, 3.4, 0.8, 1, i === 2 ? { accent: true } : { hatch: 2 });
    }),
  ),
  // MCP: an agent linked through a hub to a stack of tools.
  hub: fit(
    (() => {
      const agent = along(-4.4, 1.2);
      const hub = along(0, 1.6);
      const tools = along(4.4, 1.2);
      return [
        link([centreOf(agent, 1.2, 0.6), centreOf(hub, 1.6, 0.6)], true),
        ...[0.6, 1.9, 3.2].map(
          (z): Line => link([centreOf(hub, 1.6, 1.2), centreOf(tools, 1.2, z)], true),
        ),
        ...box(agent[0], agent[1], 0, 1.2, 1.2, 1.2, { accent: true }),
        ...box(hub[0], hub[1], 0, 1.6, 1.6, 2.4, { hatch: 5 }),
        ...[0, 1.3, 2.6].flatMap((z) => box(tools[0], tools[1], z, 1.2, 1.2, 1.1, { hatch: 2 })),
      ];
    })(),
  ),
  // Laravel: cubes built into an L, the corner solid.
  corner: fit([
    ...[0, 1, 2].flatMap((i) => box(0, 0, i * 1.5 + 1.5, 1.4, 1.4, 1.4, { hatch: 3 })),
    ...box(0, 0, 0, 1.4, 1.4, 1.4, { accent: true }),
    ...[1, 2, 3].flatMap((i) => box(i * 1.5, 0, 0, 1.4, 1.4, 1.4, { hatch: 3 })),
  ]),
  // Cloudflare: edge nodes standing along a network, joined by a dashed line, one solid.
  edge: fit(
    (() => {
      const heights = [1.4, 2.2, 3, 2.2, 1.4];
      const nodes = heights.map((h, i) => ({ x: 0.5 + i * 2, h, accent: i === 2 }));
      return [
        ...box(0, 0, 0, 10, 2.4, 0.3),
        link(
          nodes.map(({ x, h }): P3 => [x + 0.5, 1.2, h + 1]),
          true,
        ),
        ...nodes.flatMap(({ x, h, accent }) =>
          box(x, 0.7, 0.3, 1, 1, h, accent ? { accent: true } : { hatch: 3 }),
        ),
      ];
    })(),
  ),
  // PolicyStack: a policy document standing beside a consent switch, the knob solid.
  policy: fit([
    ...box(0, 0, 0, 4.4, 0.4, 5.6, { hatch: 9 }),
    ...box(5.2, 0, 0, 3.6, 1.4, 0.5),
    ...box(7.2, 0.1, 0.5, 1.3, 1.2, 1.2, { accent: true }),
  ]),
  // Capd: a tray of saved things, and one more card dropping in.
  capture: fit([
    ...box(0, 0, 0, 6.4, 4.2, 0.4, { hatch: 2 }),
    ...box(0.5, 0.5, 0.4, 2.6, 3.2, 0.25),
    ...box(3.4, 0.6, 0.4, 2.4, 3, 0.5, { hatch: 2 }),
    link(
      [
        [3.2, 2.1, 0.9],
        [3.2, 2.1, 2.5],
      ],
      true,
    ),
    ...box(2, 1.1, 2.6, 2.4, 2, 0.3, { accent: true }),
  ]),
  // arXivv: a stack of papers with one pulled out, ready to read.
  papers: fit([
    ...[0, 1, 2].flatMap((i) => box(0, 0, i * 0.4, 5, 6.4, 0.3)),
    ...box(2.6, 0.4, 1.2, 5, 6, 0.3, { accent: true }),
    ...[4, 5].flatMap((i) => box(0, 0, i * 0.4, 5, 6.4, 0.3, { hatch: 1 })),
  ]),
  // HCL for Orca: a server declared as a dashed outline, beside the same server built, its top unit solid.
  declared: fit([
    ...box(0, 0, 0, 9, 4, 0.4, { hatch: 2 }),
    ...box(0.8, 0.8, 0.4, 2.4, 2.4, 3.3, { dashed: true }),
    link(
      [
        [3.6, 2, 2],
        [5.2, 2, 2],
      ],
      true,
    ),
    ...[0, 1, 2].flatMap((i) =>
      box(5.6, 0.8, 0.4 + i * 1.1, 2.4, 2.4, 1, i === 2 ? { accent: true } : { hatch: 3 }),
    ),
  ]),
};

export type DrawingName = keyof typeof drawings;
