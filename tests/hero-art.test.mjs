import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

// The home hero swaps between two painted twins of the same scene. Owners replacing the artwork
// must ship both files at the same size, or the light/dark switch would jump.
const webpSize = file => {
  const bytes = readFileSync(new URL(`../public/${file}`, import.meta.url));
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', `${file} must be a WebP image`);
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `${file} must be a WebP image`);
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
  if (chunk === 'VP8L') { const b = bytes.readUInt32LE(21); return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1]; }
  if (chunk === 'VP8X') return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
  assert.fail(`${file} has an unknown WebP chunk ${chunk}`);
};

test('light and dark hero images are matching wide WebP twins', () => {
  const light = webpSize('hero-light.webp');
  const dark = webpSize('hero-dark.webp');
  assert.deepEqual(dark, light, 'hero-dark.webp must have the same dimensions as hero-light.webp');
  assert.ok(Math.abs(light[0] / light[1] - 16 / 9) < 0.03, `hero images must be 16:9, got ${light.join('x')}`);
  assert.ok(statSync(new URL('../public/hero-light.webp', import.meta.url)).size < 400_000, 'hero-light.webp should stay under 400 KB');
  assert.ok(statSync(new URL('../public/hero-dark.webp', import.meta.url)).size < 400_000, 'hero-dark.webp should stay under 400 KB');
});

test('the hero component and stylesheet reference both images', () => {
  const component = readFileSync(new URL('../components/home-spread.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../app/tailwind.input.css', import.meta.url), 'utf8');
  for (const file of ['/hero-light.webp', '/hero-dark.webp']) assert.match(component, new RegExp(`asset\\('${file}'\\)`));
  assert.match(css, /:root\.dark \.hero-art \{ background-image: var\(--hero-dark\); \}/);
  assert.match(css, /prefers-color-scheme: dark\) \{ :root:not\(\.light\) \.hero-art \{ background-image: var\(--hero-dark\); \}/);
});
