// Type-checked by `pnpm typecheck`, never run: the declarations in dist/ must accept the documented usage.
import { createRef } from 'react';
import { arrowUp, type IconName, type IconNode, icons, toSvg } from '../dist/index.js';
import { ArrowUpIcon, Icon, type IconComponent } from '../dist/react.js';

const name: IconName = 'arrow-up';
const node: IconNode = icons[name];
const markup: string = toSvg(arrowUp, { size: 33, title: 'Send', attributes: { 'data-x': 1 } });
const Component: IconComponent = ArrowUpIcon;
const ref = createRef<SVGSVGElement>();

export const examples = [
  markup,
  <Component key="a" />,
  <ArrowUpIcon key="b" ref={ref} size={44} className="x" title="Send" onClick={() => {}} />,
  <Icon key="c" icon={node} />,
];

// @ts-expect-error not an icon
export const missing: IconName = 'not-an-icon';

// @ts-expect-error pixel icons have no stroke width
export const stroked = toSvg(arrowUp, { strokeWidth: 2 });
