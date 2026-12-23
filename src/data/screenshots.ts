/**
 * App screenshots for project pages: src/assets/screenshots/<product id>/<name>-<lang>.png.
 * Vite-only (import.meta.glob); unit tests never import this module.
 */

import type { ImageMetadata } from 'astro';
import type { Lang } from './ui-strings';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/screenshots/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

const byKey = new Map<string, ImageMetadata>(
  Object.entries(files).map(([path, mod]) => [
    path.split('/').slice(-2).join('/').replace(/\.[^.]+$/, ''),
    mod.default,
  ])
);

/** One screenshot in the page's language. A missing file fails the build. */
export function getScreenshot(productId: string, name: string, lang: Lang): ImageMetadata {
  const key = `${productId}/${name}-${lang}`;
  const img = byKey.get(key);
  if (!img) throw new Error(`Missing screenshot: src/assets/screenshots/${key}.png`);
  return img;
}
