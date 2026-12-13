import { readFile, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';

const root = process.cwd();
const env = loadEnv('production', root, 'VITE_');
const siteUrl = (
  env.VITE_APP_URL || 'https://zalven-official.github.io/jesus-prophecies'
).replace(/\/+$/, '');
const configuredBasePath = env.VITE_BASE_PATH ?? '/jesus-prophecies';
const basePath = configuredBasePath
  ? `/${configuredBasePath.replace(/^\/+|\/+$/g, '')}/`
  : '/';

for (const file of ['llms.txt', 'sitemap.xml', 'site.webmanifest']) {
  const outputPath = `${root}/dist/${file}`;
  const source = await readFile(outputPath, 'utf8');
  const output = source
    .replaceAll('__SITE_URL__', siteUrl)
    .replaceAll('__BASE_PATH__', basePath);

  if (output.includes('__SITE_URL__') || output.includes('__BASE_PATH__')) {
    throw new Error(`Could not resolve all SEO URL tokens in dist/${file}.`);
  }

  await writeFile(outputPath, output);
}
