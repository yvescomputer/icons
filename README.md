# @yvescomputer/icons

Pixel icons for Yves Computer Company's products, drawn on the same grid as Departure Mono, the brand's only typeface.
Each icon is one 11px em: 11 by 11 whole pixels, 1px strokes, stair-stepped diagonals and 1px cut corners, never
anti-aliased. Icons fill with `currentColor`, so they take the color of the text around them in light and dark themes.

![All icons](preview.svg)

## Sizes

Render icons at whole multiples of 11, like the font: **11, 22, 33, 44**. Then every icon pixel is a whole number of
screen pixels and stays square. The default is 22, the size for buttons and rows; 11 sits inline with 11px text.
Other sizes still render (`shape-rendering: crispEdges` keeps them sharp), but some pixels come out a pixel wider than
others.

## Install

The package is installed straight from GitHub (it is not on npm). `dist/` and `svg/` are committed, so nothing builds
on install.

```sh
pnpm add github:yvescomputer/icons#v0.5.0
```

React is an optional peer dependency (18 or later), needed only for `@yvescomputer/icons/react`.

The earlier line icons (16px grid, 1.5px strokes) remain at `#v0.1.0`.

## Use

### React

```tsx
import { ArrowUpIcon, Icon } from '@yvescomputer/icons/react';
import { icons } from '@yvescomputer/icons';

<ArrowUpIcon />                                 // 22px, aria-hidden
<ArrowUpIcon size={11} className="text-muted" />
<ArrowUpIcon title="Send" />                    // role="img" with a <title>
<Icon icon={icons[name]} />                     // an icon picked at runtime
```

Components take every SVG prop and forward their ref to the `<svg>`. `size` sets width and height.

### Without a framework

```ts
import { arrowUp, toSvg } from '@yvescomputer/icons';

element.innerHTML = toSvg(arrowUp, { size: 33, className: 'icon' });
```

Each icon is also exported as data (`[element, attributes][]`, one path of whole-pixel rectangles) to render however
you like. `gridSize` is 11.

### SVG files and the sprite

Every icon ships as `@yvescomputer/icons/svg/<name>.svg`. `@yvescomputer/icons/sprite.svg` holds every icon as a
`<symbol id="icon-<name>">`:

```html
<svg width="22" height="22"><use href="/sprite.svg#icon-arrow-up" /></svg>
```

## Drawing an icon

Icons are drawn as text. `icons/<name>.txt` (kebab-case) is 11 rows of 11 characters, `#` for a pixel and `.` for none:

```
...........
.....#.....
....###....
...#.#.#...
..#..#..#..
.....#.....
.....#.....
.....#.....
.....#.....
.....#.....
...........
```

1. Draw like the font does: 1px lines, diagonals as single-pixel steps, corners cut by one pixel (`.###.` over
   `#...#`), circles from the same few shapes as the other icons. Keep a one-pixel margin unless the shape needs the
   full width, and center on column and row 5.
2. Run `pnpm build`. It checks every grid and regenerates `svg/`, `dist/`, `preview.svg` and the table below.
3. Look at the icon in `preview.svg` next to its neighbours, at 3x and at 22px, before you commit.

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
| `brain` | `BrainIcon` | `brain` |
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
| `credit-card` | `CreditCardIcon` | `creditCard` |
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
| `history` | `HistoryIcon` | `history` |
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
| `messages` | `MessagesIcon` | `messages` |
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
| `repeat` | `RepeatIcon` | `repeat` |
| `reply` | `ReplyIcon` | `reply` |
| `search` | `SearchIcon` | `search` |
| `send` | `SendIcon` | `send` |
| `settings` | `SettingsIcon` | `settings` |
| `share` | `ShareIcon` | `share` |
| `sheet` | `SheetIcon` | `sheet` |
| `shield` | `ShieldIcon` | `shield` |
| `sidebar` | `SidebarIcon` | `sidebar` |
| `sliders` | `SlidersIcon` | `sliders` |
| `sparkle` | `SparkleIcon` | `sparkle` |
| `square` | `SquareIcon` | `square` |
| `square-dot` | `SquareDotIcon` | `squareDot` |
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
