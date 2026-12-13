import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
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
const html = await readFile(`${root}/dist/index.html`, 'utf8');
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const jsonLd = html.match(
  /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/,
)?.[1];

assert.equal(
  canonical,
  `${siteUrl}/`,
  'Canonical URL must match the site URL.',
);
assert.match(html, /<meta\s+name="robots"\s+content="index, follow,/);
assert.match(html, /<div id="root"><\/div>/, 'The homepage must stay blank.');
assert.doesNotMatch(html, /__SITE_URL__/, 'SEO URL token was not replaced.');
assert.ok(html.includes(`${siteUrl}/og-image.png`));
assert.ok(html.includes(`href="${basePath}jesus-prophecies.svg"`));

const structuredData = JSON.parse(jsonLd ?? 'null');
const schemaTypes = structuredData?.['@graph']?.map((item) => item['@type']);
assert.deepEqual(schemaTypes, ['WebSite', 'WebPage']);

const sitemap = await readFile(`${root}/dist/sitemap.xml`, 'utf8');
assert.match(
  sitemap,
  new RegExp(`<loc>${siteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/</loc>`),
);

const llms = await readFile(`${root}/dist/llms.txt`, 'utf8');
assert.match(llms, /^# Jesus Prophecies/m);
assert.ok(llms.includes(`${siteUrl}/`));

const manifest = JSON.parse(
  await readFile(`${root}/dist/site.webmanifest`, 'utf8'),
);
assert.equal(manifest.start_url, basePath);
assert.equal(manifest.scope, basePath);
assert.equal(manifest.icons[0].src, `${basePath}jesus-prophecies.svg`);

const socialImage = await readFile(`${root}/dist/og-image.png`);
assert.equal(socialImage.toString('ascii', 1, 4), 'PNG');
assert.equal(socialImage.readUInt32BE(16), 1200);
assert.equal(socialImage.readUInt32BE(20), 630);
assert.ok((await stat(`${root}/dist/jesus-prophecies.svg`)).isFile());
await assert.rejects(stat(`${root}/dist/robots.txt`), { code: 'ENOENT' });

console.log(
  'SEO output verified: blank page, base path, canonical, schema, sitemap, llms, and social image.',
);
