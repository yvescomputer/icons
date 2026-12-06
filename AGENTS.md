# @yvescomputer/icons

Pixel icons on Departure Mono's grid: 11 by 11 whole pixels, 1px strokes, stepped diagonals, 1px cut corners,
`currentColor`, `shape-rendering: crispEdges`. See README.md for usage and drawing rules.

## Layout

- `icons/*.txt`: the source of truth, one 11x11 grid per icon (`#` on, `.` off), kebab-case names.
- `scripts/build.mjs`: validates the grids and generates `svg/`, `dist/` (data, React components, sprite, types),
  `preview.svg` and the README icon table. Zero dependencies.
- `svg/`, `dist/` and `preview.svg` are committed (the package installs from GitHub without a build). Never edit them
  by hand.

## Rules

- No runtime dependencies. React stays an optional peer.
- Run `pnpm build` after touching `icons/`, and `pnpm check` before committing (CI fails if the build is stale).
- Keep names and pixels stable: renaming or redrawing an icon is a breaking change for every product that uses it.
- Sizes are multiples of 11 (default 22). Never add anti-aliasing, strokes or curves; every shape is whole pixels.
- Review new icons visually (render `preview.svg`) before committing.
