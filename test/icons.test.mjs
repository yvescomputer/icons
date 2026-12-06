import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as data from '../dist/index.js';
import * as react from '../dist/react.js';

const root = join(import.meta.dirname, '..');
const files = readdirSync(join(root, 'icons'))
  .filter((f) => f.endsWith('.svg'))
  .map((f) => f.slice(0, -4))
  .sort();
const components = Object.fromEntries(Object.entries(react));
const pascal = (name) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());

test('every SVG file is exported as data, by name and as a React component', () => {
  assert.deepEqual([...data.iconNames], files);
  assert.deepEqual(Object.keys(data.icons), files);
  for (const name of files) {
    assert.ok(data.icons[name].length > 0, name);
    assert.equal(typeof components[`${pascal(name)}Icon`], 'object', `${pascal(name)}Icon`);
    assert.equal(components[`${pascal(name)}Icon`].displayName, `${pascal(name)}Icon`);
  }
});

test('the icons Senji drew by hand keep their exact geometry', () => {
  assert.deepEqual(data.plus, [['path', { d: 'M8 3v10M3 8h10' }]]);
  assert.deepEqual(data.arrowUp, [['path', { d: 'M8 13V3M3.5 7.5 8 3l4.5 4.5' }]]);
  assert.deepEqual(data.wave, [['path', { d: 'M2.5 7v2M5.25 5v6M8 3v10M10.75 5v6M13.5 7v2' }]]);
  assert.deepEqual(data.stop, [
    ['rect', { x: '4', y: '4', width: '8', height: '8', rx: '1.5', fill: 'currentColor', stroke: 'none' }],
  ]);
});

test('toSvg hides decorative icons and labels titled ones', () => {
  const plain = data.toSvg(data.plus);
  assert.match(plain, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="16" height="16" viewBox="0 0 16 16"/);
  assert.match(plain, /aria-hidden="true"/);
  assert.match(plain, /<path d="M8 3v10M3 8h10"\/><\/svg>$/);

  const titled = data.toSvg(data.plus, { size: 24, title: 'Add <file>', className: 'i', attributes: { 'data-x': 1 } });
  assert.match(titled, /width="24" height="24"/);
  assert.match(titled, /role="img"/);
  assert.doesNotMatch(titled, /aria-hidden/);
  assert.match(titled, /<title>Add &lt;file&gt;<\/title>/);
  assert.match(titled, /class="i"/);
  assert.match(titled, /data-x="1"/);
});

test('React components render the same SVG and pass props through', () => {
  const html = renderToStaticMarkup(createElement(react.PlusIcon, { className: 'c', size: 20 }));
  assert.equal(
    html,
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="c"><path d="M8 3v10M3 8h10"></path></svg>',
  );
  const titled = renderToStaticMarkup(createElement(react.Icon, { icon: data.icons.check, title: 'Done' }));
  assert.match(titled, /role="img"/);
  assert.match(titled, /<title>Done<\/title><path d="M3 8.5 6.5 12 13 4.5"><\/path>/);
});

test('the sprite has one symbol per icon', () => {
  const sprite = readFileSync(join(root, 'dist/sprite.svg'), 'utf8');
  const ids = [...sprite.matchAll(/<symbol id="icon-([a-z0-9-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, files);
});
