const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

function load() {
  const source = fs.readFileSync('src/lib/email-typo.ts', 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const module = { exports: {} };
  new Function('module', 'exports', code)(module, module.exports);
  return module.exports;
}
const { suggestEmail, looksLikeEmail } = load();

test('suggests fixes for common domain typos', () => {
  assert.equal(suggestEmail('bride@gamil.com'), 'bride@gmail.com');
  assert.equal(suggestEmail('bride@gmial.com'), 'bride@gmail.com');
  assert.equal(suggestEmail('bride@gmail.con'), 'bride@gmail.com');
  assert.equal(suggestEmail('bride@gmail'), 'bride@gmail.com');
  assert.equal(suggestEmail('bride@yaho.com'), 'bride@yahoo.com');
  assert.equal(suggestEmail('bride@hotmial.com'), 'bride@hotmail.com');
  assert.equal(suggestEmail('Bride.Name@GAMIL.COM'), 'Bride.Name@gmail.com');
});

test('leaves real addresses alone', () => {
  for (const email of ['bride@gmail.com', 'bride@mail.com', 'bride@ymail.com', 'bride@gmx.com', 'bride@me.com',
    'bride@ladyvictoriadesigns.com', 'bride@company.org', 'bride@', '', 'no-at-sign']) {
    assert.equal(suggestEmail(email), null, email);
  }
});

test('basic email shape check', () => {
  assert.ok(looksLikeEmail('a@b.co'));
  assert.ok(!looksLikeEmail('a@b'));
  assert.ok(!looksLikeEmail('a b@c.com'));
});
