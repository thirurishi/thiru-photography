// Runs on every Cloudflare deploy: makes fast web copies of every photo.
// photos/NAME.ext  ->  thumbs/sm/NAME.webp (800px)  and  thumbs/lg/NAME.webp (2000px)
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'photos';
const SIZES = { sm: 800, lg: 2000 };
const OK = /\.(jpe?g|png|webp|tiff?|avif)$/i;

const files = (await readdir(SRC)).filter(f => OK.test(f));
for (const k of Object.keys(SIZES)) await mkdir(path.join('thumbs', k), { recursive: true });

let done = 0, failed = 0;
const queue = [...files];
async function worker() {
  while (queue.length) {
    const f = queue.shift();
    const base = f.replace(/\.[^.]+$/, '');
    try {
      for (const [k, w] of Object.entries(SIZES)) {
        await sharp(path.join(SRC, f), { limitInputPixels: false })
          .rotate()
          .resize({ width: w, height: w, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: k === 'sm' ? 72 : 80 })
          .toFile(path.join('thumbs', k, base + '.webp'));
      }
      done++;
    } catch (e) { failed++; console.error('skip', f, e.message); }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
console.log(`optimized ${done} photos, ${failed} skipped`);
