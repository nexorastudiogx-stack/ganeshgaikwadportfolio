import { cp, mkdir, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'public/assets']) {
  const target = 'dist/' + file;
  await cp(file, target, { recursive: true });
}
