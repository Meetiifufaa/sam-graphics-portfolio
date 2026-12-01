import { put } from '@vercel/blob';
import { readdir, writeFile } from 'node:fs/promises';
import { join, basename } from 'node:path';

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error('Missing BLOB_READ_WRITE_TOKEN. Add a Vercel Blob read/write token before running this script.');
  process.exit(1);
}
const folder = new URL('../public/portfolio/', import.meta.url);
const files = await readdir(folder);
const result = {};
for (const file of files.filter(name => name.endsWith('.jpg')).sort()) {
  const path = join(new URL(folder).pathname, file);
  const uploaded = await put(`sam-graphics/${basename(file)}`, new Blob([await (await import('node:fs/promises')).readFile(path)], { type: 'image/jpeg' }), {
    access: 'public', addRandomSuffix: false, allowOverwrite: true,
    token: process.env.BLOB_READ_WRITE_TOKEN
  });
  result[file] = uploaded.url;
  console.log(`Uploaded ${file}`);
}
await writeFile(new URL('../src/data/blob-assets.json', import.meta.url), JSON.stringify(result, null, 2));
console.log('Blob URLs saved to src/data/blob-assets.json');
