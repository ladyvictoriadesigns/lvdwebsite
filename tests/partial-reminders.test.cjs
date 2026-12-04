const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function load({ candidates, handled = new Set() }) {
  const sent = [];
  const stamped = [];
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync('src/lib/partial-reminder-emails.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  vm.runInNewContext(code, {
    exports, console: { error() {} }, URL,
    require(name) {
      if (name === 'nodemailer') return { default: { createTransport: () => ({ sendMail: async (mail) => { sent.push(mail); } }) } };
      if (name === './studio-mail') return { studioMailLogin: () => ({ user: 'hello@example.org', pass: 'x' }) };
      if (name === './partial-leads') return {
        getReminderCandidates: async () => ({ available: true, candidates }),
        markReminderSent: async (id) => { stamped.push(id); return true; },
        reminderAlreadyHandled: async (email) => handled.has(email),
      };
      throw new Error(`Unexpected import: ${name}`);
    },
  });
  return { lib: exports, sent, stamped };
}

const row = (id, email, name = 'Valentina Rossi') => ({ id, form: 'inquire', page: '/inquire', name, email, celebration_type: 'Wedding', event_date: null, updated_at: '2026-12-01T00:00:00Z' });

test('one reminder per person, none to people who already inquired, tests or blocked senders', async () => {
  const { lib, sent, stamped } = load({
    candidates: [
      row('a', 'valentina@gmail.com'), row('b', 'Valentina@gmail.com'),
      row('c', 'done@gmail.com'), row('d', 'irene@gmail.com', 'Irene TEST'),
      row('e', 'test@gmail.com'), row('f', 'emmahines23@gamil.com'), row('g', 'someone@example.com'),
    ],
    handled: new Set(['done@gmail.com']),
  });
  const result = await lib.runPartialReminders();
  assert.deepEqual(stamped, ['a']);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'valentina@gmail.com');
  assert.equal(result.skipped, 6);
});

test('reminder copy does not promise their answers were saved', () => {
  const { lib } = load({ candidates: [] });
  const email = lib.buildReminderEmail(row('a', 'valentina@gmail.com'));
  assert.match(email.text, /^Hi Valentina,/);
  assert.doesNotMatch(email.text, /saved everything/i);
  assert.match(email.text, /utm_campaign=finish_your_inquiry/);
});

test('real names containing "test" letters are not treated as tests', () => {
  const { lib } = load({ candidates: [] });
  assert.equal(lib.isTestOrBlocked({ email: 'celeste@gmail.com', name: 'Celeste Testa' }), false);
  assert.equal(lib.isTestOrBlocked({ email: 'contest.winner@gmail.com', name: 'Ana' }), false);
});
