# @yvescomputer/icons

Line icons on a 16 by 16 grid: 1.5px stroke, round caps and joins, `currentColor`. See README.md for usage.

## Layout

- `icons/*.svg`: the source of truth, one icon per file, kebab-case names.
- `scripts/build.mjs`: validates the icons and generates `dist/` (data, React components, sprite, types),
  `preview.svg` and the README icon table. Zero dependencies.
- `dist/` and `preview.svg` are committed (the package installs from GitHub without a build). Never edit them by hand.

## Rules

- No runtime dependencies. React stays an optional peer.
- Run `pnpm build` after touching `icons/`, and `pnpm check` before committing (CI fails if the build is stale).
- Keep the existing names and geometry stable: renaming or redrawing an icon is a breaking change for every product
  that uses it. `arrow-up`, `plus`, `stop` and `wave` match Senji's original hand-drawn icons exactly (see the test).
- Review new icons visually at 2x and at 16px before committing.
