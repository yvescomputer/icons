import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as data from '../dist/index.js';
import * as react from '../dist/react.js';

const root = join(import.meta.dirname, '..');
const names = readdirSync(join(root, 'icons'))
  .filter((f) => f.endsWith('.txt'))
  .map((f) => f.slice(0, -4))
  .sort();
const grid = (name) =>
  readFileSync(join(root, 'icons', `${name}.txt`), 'utf8')
    .trimEnd()
    .split('\n');
const components = Object.fromEntries(Object.entries(react));
const pascal = (name) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());

/** Paints a generated path back onto an 11x11 grid, failing on anything but whole-pixel rectangles. */
function paint(d) {
  const rows = Array.from({ length: 11 }, () => Array(11).fill('.'));
  const rect = /M(\d+) (\d+)h(\d+)v(\d+)h-(\d+)z/y;
  let m;
  for (rect.lastIndex = 0; rect.lastIndex < d.length; ) {
    m = rect.exec(d);
    assert.ok(m, `unexpected path data at ${rect.lastIndex}: ${d}`);
    const [x, y, w, h, back] = m.slice(1).map(Number);
    assert.equal(back, w);
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) {
        assert.equal(rows[j][i], '.', `pixel ${i},${j} drawn twice`);
        rows[j][i] = '#';
      }
  }
  return rows.map((r) => r.join(''));
}

test('every grid is exported as data, by name and as a React component', () => {
  assert.equal(names.length >= 100, true);
  assert.deepEqual([...data.iconNames], names);
  assert.deepEqual(Object.keys(data.icons), names);
  assert.equal(data.gridSize, 11);
  for (const name of names) {
    assert.equal(typeof components[`${pascal(name)}Icon`], 'object', `${pascal(name)}Icon`);
    assert.equal(components[`${pascal(name)}Icon`].displayName, `${pascal(name)}Icon`);
  }
});

test('each icon draws exactly the pixels of its grid, once each', () => {
  for (const name of names) {
    const [[tag, { d }], ...rest] = data.icons[name];
    assert.equal(tag, 'path');
    assert.equal(rest.length, 0);
    assert.deepEqual(paint(d), grid(name), name);
  }
});

test('the SVG files and the sprite carry the same paths', () => {
  const sprite = readFileSync(join(root, 'dist/sprite.svg'), 'utf8');
  for (const name of names) {
    const { d } = data.icons[name][0][1];
    assert.equal(
      readFileSync(join(root, 'svg', `${name}.svg`), 'utf8'),
      `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 11 11" fill="currentColor" shape-rendering="crispEdges"><path d="${d}"/></svg>\n`,
    );
    assert.ok(sprite.includes(`<symbol id="icon-${name}" viewBox="0 0 11 11"`), name);
    assert.ok(sprite.includes(`<path d="${d}"/>`), name);
  }
});

test('toSvg hides decorative icons and labels titled ones', () => {
  const plain = data.toSvg(data.plus);
  assert.match(
    plain,
    /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="22" height="22" viewBox="0 0 11 11" fill="currentColor" shape-rendering="crispEdges"/,
  );
  assert.match(plain, /aria-hidden="true"/);

  const titled = data.toSvg(data.plus, { size: 33, title: 'Add <file>', className: 'i', attributes: { 'data-x': 1 } });
  assert.match(titled, /width="33" height="33"/);
  assert.match(titled, /role="img"/);
  assert.doesNotMatch(titled, /aria-hidden/);
  assert.match(titled, /<title>Add &lt;file&gt;<\/title>/);
  assert.match(titled, /class="i"/);
  assert.match(titled, /data-x="1"/);
});

test('React components render the same SVG and pass props through', () => {
  const { d } = data.plus[0][1];
  const html = renderToStaticMarkup(createElement(react.PlusIcon, { className: 'c', size: 44 }));
  assert.equal(
    html,
    `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 11 11" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true" focusable="false" class="c"><path d="${d}"></path></svg>`,
  );
  const titled = renderToStaticMarkup(createElement(react.Icon, { icon: data.icons.check, title: 'Done' }));
  assert.match(titled, /width="22"/);
  assert.match(titled, /role="img"/);
  assert.match(titled, /<title>Done<\/title><path d="/);
});
