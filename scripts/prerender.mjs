// Bakes the rendered app into dist/index.html so crawlers and link previews see real content without JS
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = path.join(root, 'dist-ssr');
const indexPath = path.join(root, 'dist', 'index.html');

const {render, renderNotFound} = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
// The page is readable before the app script runs, so let fonts and CSS have the bandwidth first
const template = fs
  .readFileSync(indexPath, 'utf8')
  .replace('<script type="module"', '<script type="module" fetchpriority="low"');
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error('prerender: root placeholder not found in dist/index.html');
}

fs.writeFileSync(indexPath, template.replace(placeholder, () => `<div id="root">${render()}</div>`));
// 404.html: same styles and fonts, but no app script, structured data, canonical or social tags
const notFound = template
  .replace(/<script\b[\s\S]*?<\/script>/g, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<link rel="canonical"[^>]*>/, '')
  .replace(/<link rel="(?:modulepreload|preload" as="image)"[^>]*>/g, '')
  .replace(/<meta (?:property="og:|name="twitter:|name="description")[^>]*>/g, '')
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>صفحه پیدا نشد | سان پرتو انرژی</title>')
  .replace(placeholder, () => `<div id="root">${renderNotFound()}</div>`)
  .replace(/^\s*\n/gm, '');
fs.writeFileSync(path.join(root, 'dist', '404.html'), notFound);

fs.rmSync(ssrDir, {recursive: true, force: true});
console.log('prerender: wrote dist/index.html and dist/404.html');
