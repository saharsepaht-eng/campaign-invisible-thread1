import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'src', 'content');
const assetDir = path.join(root, 'public', 'assets');
const sourceAssetDir = path.join(root, 'src', 'assets');
const fragments = (await readdir(contentDir)).filter((name) => name.endsWith('.html') && name !== 'footer.html');
const required = ['home', 'notification', 'characters', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 'ending', 'references'];
const ids = new Set(['home', 'notification', 'characters', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 'ending', 'references']);
const errors = [];
const internalLinks = [];
let controlCount = 0;

for (const name of required.map((id) => `${id}.html`)) {
  if (!fragments.includes(name)) errors.push(`Missing content fragment: ${name}`);
}

for (const file of fragments) {
  const html = await readFile(path.join(contentDir, file), 'utf8');
  controlCount += (html.match(/<(?:button|input|textarea|select)\b/gi) ?? []).length;
  for (const match of html.matchAll(/\bid=["']([^"']+)["']/g)) {
    if (ids.has(match[1])) errors.push(`Duplicate id "${match[1]}" found in ${file}`);
    ids.add(match[1]);
  }
  for (const match of html.matchAll(/href=["']#([^"']+)["']/g)) internalLinks.push({ file, id: match[1] });
  for (const match of html.matchAll(/(?:src|href)=["']assets\/([^"']+)["']/g)) {
    try { await access(path.join(assetDir, match[1])); }
    catch { errors.push(`Broken local asset reference in ${file}: ${match[1]}`); }
  }
}

const css = await readFile(path.join(root, 'src', 'styles', 'legacy.css'), 'utf8');
for (const match of css.matchAll(/url\([\"']?\.\.\/assets\/([^\"')]+)[\"']?\)/g)) {
  try { await access(path.join(sourceAssetDir, match[1])); }
  catch { errors.push(`Broken CSS asset reference: ${match[1]}`); }
}
for (const link of internalLinks) if (!ids.has(link.id)) errors.push(`Broken internal anchor in ${link.file}: #${link.id}`);

const runtime = await readFile(path.join(root, 'src', 'legacy', 'initializeLegacyInteractions.js'), 'utf8');
for (const marker of ['firstChoices', 'secondChoices', 'thirdChoices', 'shareButton', 'resetCampaign', 'data-reflection', 'data-challenge']) {
  if (!runtime.includes(marker)) errors.push(`Missing preserved interaction hook: ${marker}`);
}
if (!runtime.includes("KEY='care-thread-campaign-v2'")) errors.push('The existing local persistence key was not preserved.');

console.log(`Content fragments: ${fragments.length}`);
console.log(`Unique content ids: ${ids.size}`);
console.log(`Interactive HTML controls: ${controlCount}`);
console.log(`Local assets: ${(await readdir(assetDir)).length} public + ${(await readdir(sourceAssetDir)).length} CSS sources`);
console.log(`Legacy interaction runtime: ${runtime.length.toLocaleString('en-US')} characters`);
if (errors.length) {
  console.error('\nAUDIT FAILED');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('\nAUDIT PASSED');
}
