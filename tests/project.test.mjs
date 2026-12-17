import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');

test('all 9 campaign stations have independent React boundaries and content fragments', async () => {
  for (let index = 1; index <= 9; index += 1) {
    const id = `s${index}`;
    await access(path.join(root, `src/content/${id}.html`));
    await access(path.join(root, `src/components/sections/Station${String(index).padStart(2, '0')}.tsx`));
  }
  const app = await read('src/App.tsx');
  for (let index = 1; index <= 9; index += 1) assert.match(app, new RegExp(`<Station${String(index).padStart(2, '0')} \/>`));
});

test('branch engine preserves dependency invalidation and local persistence', async () => {
  const runtime = await read('src/legacy/initializeLegacyInteractions.js');
  assert.match(runtime, /delete state\.choices\[person\+'_second'\]/);
  assert.match(runtime, /delete state\.choices\[person\+'_third'\]/);
  assert.match(runtime, /localStorage\.setItem\(KEY,JSON\.stringify\(state\)\)/);
  assert.match(runtime, /localStorage\.removeItem\(KEY\)/);
  assert.match(runtime, /care-thread-campaign-v2/);
});

test('all four campaign illustrations are available locally', async () => {
  for (const image of ['care-panorama.webp', 'maryam-illustration.webp', 'zahra-illustration.webp', 'nahid-illustration.webp']) {
    await access(path.join(root, 'public/assets', image));
    await access(path.join(root, 'src/assets', image));
  }
});

test('React shell contains the connected SVG spine and study mode', async () => {
  const spine = await read('src/components/story/StorySpine.tsx');
  const nav = await read('src/components/navigation/TopNavigation.tsx');
  assert.match(spine, /master-thread/);
  assert.match(spine, /ResizeObserver/);
  assert.match(spine, /strokeDashoffset/);
  assert.match(nav, /readingMode/);
  assert.match(nav, /aria-current/);
});

test('share and reset actions are present in the campaign ending', async () => {
  const ending = await read('src/content/ending.html');
  assert.match(ending, /id="shareButton"/);
  assert.match(ending, /id="resetCampaign"/);
  assert.match(ending, /id="branch-live"/);
});
