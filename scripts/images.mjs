import {mkdir, readdir} from 'node:fs/promises';
import {parse} from 'node:path';
import sharp from 'sharp';
await mkdir('public/_img', {recursive: true});
for (const f of (await readdir('public')).filter((n) => /\.(webp|png|jpe?g)$/.test(n)))
  for (const w of [640, 1080, 1920]) // keep in sync with deviceSizes in next.config.ts
    await sharp(`public/${f}`).resize({width: w, withoutEnlargement: true}).webp({quality: 78}).toFile(`public/_img/${parse(f).name}-${w}.webp`);
