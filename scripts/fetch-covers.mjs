// Copies book covers from their own repositories, so the Books page follows them.
// Runs before each build. If anything goes wrong, the stored cover is kept and the
// script still exits normally, so a missing cover never stops a deploy.
import { readFile, writeFile } from 'node:fs/promises';

const COVERS = [
  {
    from: 'https://raw.githubusercontent.com/sufyansuleman/genetics-intro/main/assets/cover.png',
    to: new URL('../public/covers/genetics-intro.jpg', import.meta.url)
  },
  {
    from: 'https://raw.githubusercontent.com/sufyansuleman/consanguinity-urdu/main/assets/cover/cover-1200.webp',
    to: new URL('../public/covers/nasl-dar-nasl.jpg', import.meta.url)
  }
];

for (const { from, to } of COVERS) {
  const name = to.pathname.split('/').pop();
  try {
    const { default: sharp } = await import('sharp');
    const res = await fetch(from, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const source = sharp(Buffer.from(await res.arrayBuffer()));
    const { width, height } = await source.metadata();
    if (width < 800 || height <= width) throw new Error(`unexpected size ${width}x${height}`);
    const cover = await source.resize({ width: 800 }).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
    const stored = await readFile(to).catch(() => null);
    if (stored?.equals(cover)) {
      console.log(`${name}: unchanged`);
    } else {
      await writeFile(to, cover);
      console.log(`${name}: updated`);
    }
  } catch (err) {
    console.warn(`${name}: kept the stored cover (${err.message})`);
  }
}
