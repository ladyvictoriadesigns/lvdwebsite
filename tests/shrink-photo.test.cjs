const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

function load(path) {
  const source = fs.readFileSync(path, 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const module = { exports: {} };
  new Function('module', 'exports', code)(module, module.exports);
  return module.exports;
}
const { fitWithin, shouldShrink, jpegName, shrinkPhoto, MAX_EDGE_PX } = load('src/lib/shrink-photo.ts');

test('scales the longest side down to 2400px and keeps the shape', () => {
  assert.deepEqual(fitWithin(4032, 3024), { width: 2400, height: 1800 });
  assert.deepEqual(fitWithin(3024, 4032), { width: 1800, height: 2400 });
  assert.equal(MAX_EDGE_PX, 2400);
});

test('never scales a small photo up', () => {
  assert.deepEqual(fitWithin(1200, 800), { width: 1200, height: 800 });
});

test('only big, non-GIF photos are shrunk', () => {
  const MB = 1024 * 1024;
  assert.equal(shouldShrink({ size: 5 * MB, type: 'image/jpeg' }), true);
  assert.equal(shouldShrink({ size: 5 * MB, type: 'image/heic' }), true);
  assert.equal(shouldShrink({ size: 5 * MB, type: '' }), true);
  assert.equal(shouldShrink({ size: 1 * MB, type: 'image/jpeg' }), false);
  assert.equal(shouldShrink({ size: 5 * MB, type: 'image/gif' }), false);
});

test('a shrunk photo gets a .jpg name', () => {
  assert.equal(jpegName('IMG_1234.HEIC'), 'IMG_1234.jpg');
  assert.equal(jpegName('venue.photo.png'), 'venue.photo.jpg');
  assert.equal(jpegName('noextension'), 'noextension.jpg');
});

test('outside a browser the original file comes back unchanged', async () => {
  const file = { size: 9 * 1024 * 1024, type: 'image/jpeg', name: 'big.jpg' };
  assert.equal(await shrinkPhoto(file), file);
});

test('all three inquiry forms shrink photos before upload', () => {
  for (const path of ['src/app/inquire/page.tsx', 'src/app/reserve/page.tsx', 'src/app/consultation/ConsultationClient.tsx']) {
    const source = fs.readFileSync(path, 'utf8');
    assert.match(source, /form\.append\("file", await shrinkPhoto\(file\)\)/, path);
  }
});

test('the Inquire page sends the same funnel events as the reserve form', () => {
  const source = fs.readFileSync('src/app/inquire/page.tsx', 'utf8');
  for (const event of ['FormView', 'FormStart', 'FormStep']) {
    assert.match(source, new RegExp(`"${event}"`), event);
  }
  assert.match(source, /1: "contact"/);
});
