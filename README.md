# @yvescomputer/icons

Line icons for Yves Computer Company's products, drawn for the MONO brand: monochrome, quiet and precise. Every icon
sits on a 16 by 16 grid with a 1.5px stroke and round caps and joins, and is painted in `currentColor`, so it takes the
color of the text around it in light and dark themes.

![All icons](preview.svg)

## Install

The package is installed straight from GitHub (it is not on npm). `dist/` is committed, so nothing builds on install.

```sh
pnpm add github:yvescomputer/icons#v0.1.0
```

React is an optional peer dependency (18 or later), needed only for `@yvescomputer/icons/react`.

## Use

### React

```tsx
import { ArrowUpIcon, Icon } from '@yvescomputer/icons/react';
import { icons } from '@yvescomputer/icons';

<ArrowUpIcon />                                 // 16px, aria-hidden
<ArrowUpIcon size={20} className="text-muted" />
<ArrowUpIcon title="Send" />                    // role="img" with a <title>
<Icon icon={icons[name]} />                     // an icon picked at runtime
```

Components take every SVG prop and forward their ref to the `<svg>`. `size` sets width and height (default 16).
`strokeWidth` defaults to 1.5; the stroke scales with the size, so at 24px it draws as 2.25px.

### Without a framework

```ts
import { arrowUp, toSvg } from '@yvescomputer/icons';

element.innerHTML = toSvg(arrowUp, { size: 20, className: 'icon' });
```

Each icon is also exported as data (`[element, attributes][]`) to render however you like.

### SVG files and the sprite

The source files ship as they are, at `@yvescomputer/icons/svg/<name>.svg`. `@yvescomputer/icons/sprite.svg` holds
every icon as a `<symbol id="icon-<name>">`:

```html
<svg width="16" height="16"><use href="/sprite.svg#icon-arrow-up" /></svg>
```

## Drawing an icon

1. Add `icons/<name>.svg` (kebab-case), in the same form as the others: the standard root tag, then one shape per line.
   Only `path`, `circle`, `ellipse`, `rect` and `line` are allowed, with `fill`/`stroke` limited to `currentColor` or
   `none`. Use `fill="currentColor"` for solid marks such as dots, and keep shapes about 2px inside the edge
   (1.5px at most).
2. Run `pnpm build`. It checks every file against those rules and regenerates `dist/`, `preview.svg` and the table
   below.
3. Look at the icon in `preview.svg` at 2x and at 16px, next to its neighbours, before you commit.

`pnpm check` runs everything CI runs: the build is up to date, Biome, the type declarations and the tests.

## Icons

<!-- ICONS:START -->

| Name | React | Data |
| --- | --- | --- |
| `activity` | `ActivityIcon` | `activity` |
| `alert-circle` | `AlertCircleIcon` | `alertCircle` |
| `alert-triangle` | `AlertTriangleIcon` | `alertTriangle` |
| `archive` | `ArchiveIcon` | `archive` |
| `arrow-down` | `ArrowDownIcon` | `arrowDown` |
| `arrow-left` | `ArrowLeftIcon` | `arrowLeft` |
| `arrow-right` | `ArrowRightIcon` | `arrowRight` |
| `arrow-up` | `ArrowUpIcon` | `arrowUp` |
| `arrow-up-right` | `ArrowUpRightIcon` | `arrowUpRight` |
| `bell` | `BellIcon` | `bell` |
| `bell-off` | `BellOffIcon` | `bellOff` |
| `bolt` | `BoltIcon` | `bolt` |
| `bookmark` | `BookmarkIcon` | `bookmark` |
| `bot` | `BotIcon` | `bot` |
| `browser` | `BrowserIcon` | `browser` |
| `calendar` | `CalendarIcon` | `calendar` |
| `camera` | `CameraIcon` | `camera` |
| `check` | `CheckIcon` | `check` |
| `check-circle` | `CheckCircleIcon` | `checkCircle` |
| `chevron-down` | `ChevronDownIcon` | `chevronDown` |
| `chevron-left` | `ChevronLeftIcon` | `chevronLeft` |
| `chevron-right` | `ChevronRightIcon` | `chevronRight` |
| `chevron-up` | `ChevronUpIcon` | `chevronUp` |
| `chevrons-up-down` | `ChevronsUpDownIcon` | `chevronsUpDown` |
| `circle` | `CircleIcon` | `circle` |
| `circle-dot` | `CircleDotIcon` | `circleDot` |
| `clock` | `ClockIcon` | `clock` |
| `close` | `CloseIcon` | `close` |
| `cloud` | `CloudIcon` | `cloud` |
| `code` | `CodeIcon` | `code` |
| `copy` | `CopyIcon` | `copy` |
| `cursor` | `CursorIcon` | `cursor` |
| `download` | `DownloadIcon` | `download` |
| `edit` | `EditIcon` | `edit` |
| `external` | `ExternalIcon` | `external` |
| `eye` | `EyeIcon` | `eye` |
| `eye-off` | `EyeOffIcon` | `eyeOff` |
| `file` | `FileIcon` | `file` |
| `file-text` | `FileTextIcon` | `fileText` |
| `filter` | `FilterIcon` | `filter` |
| `folder` | `FolderIcon` | `folder` |
| `globe` | `GlobeIcon` | `globe` |
| `grid` | `GridIcon` | `grid` |
| `heart` | `HeartIcon` | `heart` |
| `help-circle` | `HelpCircleIcon` | `helpCircle` |
| `home` | `HomeIcon` | `home` |
| `image` | `ImageIcon` | `image` |
| `inbox` | `InboxIcon` | `inbox` |
| `info` | `InfoIcon` | `info` |
| `key` | `KeyIcon` | `key` |
| `keyboard` | `KeyboardIcon` | `keyboard` |
| `link` | `LinkIcon` | `link` |
| `list` | `ListIcon` | `list` |
| `loader` | `LoaderIcon` | `loader` |
| `lock` | `LockIcon` | `lock` |
| `log-out` | `LogOutIcon` | `logOut` |
| `mail` | `MailIcon` | `mail` |
| `map-pin` | `MapPinIcon` | `mapPin` |
| `menu` | `MenuIcon` | `menu` |
| `message` | `MessageIcon` | `message` |
| `mic` | `MicIcon` | `mic` |
| `mic-off` | `MicOffIcon` | `micOff` |
| `minus` | `MinusIcon` | `minus` |
| `monitor` | `MonitorIcon` | `monitor` |
| `moon` | `MoonIcon` | `moon` |
| `more-horizontal` | `MoreHorizontalIcon` | `moreHorizontal` |
| `more-vertical` | `MoreVerticalIcon` | `moreVertical` |
| `panel` | `PanelIcon` | `panel` |
| `paperclip` | `PaperclipIcon` | `paperclip` |
| `pause` | `PauseIcon` | `pause` |
| `phone` | `PhoneIcon` | `phone` |
| `phone-off` | `PhoneOffIcon` | `phoneOff` |
| `play` | `PlayIcon` | `play` |
| `plug` | `PlugIcon` | `plug` |
| `plus` | `PlusIcon` | `plus` |
| `power` | `PowerIcon` | `power` |
| `redo` | `RedoIcon` | `redo` |
| `refresh` | `RefreshIcon` | `refresh` |
| `search` | `SearchIcon` | `search` |
| `send` | `SendIcon` | `send` |
| `settings` | `SettingsIcon` | `settings` |
| `share` | `ShareIcon` | `share` |
| `shield` | `ShieldIcon` | `shield` |
| `sidebar` | `SidebarIcon` | `sidebar` |
| `sliders` | `SlidersIcon` | `sliders` |
| `sparkle` | `SparkleIcon` | `sparkle` |
| `star` | `StarIcon` | `star` |
| `stop` | `StopIcon` | `stop` |
| `sun` | `SunIcon` | `sun` |
| `terminal` | `TerminalIcon` | `terminal` |
| `trash` | `TrashIcon` | `trash` |
| `undo` | `UndoIcon` | `undo` |
| `unlock` | `UnlockIcon` | `unlock` |
| `upload` | `UploadIcon` | `upload` |
| `user` | `UserIcon` | `user` |
| `users` | `UsersIcon` | `users` |
| `vault` | `VaultIcon` | `vault` |
| `video` | `VideoIcon` | `video` |
| `volume` | `VolumeIcon` | `volume` |
| `volume-off` | `VolumeOffIcon` | `volumeOff` |
| `wave` | `WaveIcon` | `wave` |
| `x-circle` | `XCircleIcon` | `xCircle` |

<!-- ICONS:END -->

## License

MIT, © Yves Computer Company.
