/**
 * Email checks shared by the inquiry forms.
 *
 * Two layers: a plain format check, and a "did you mean" suggestion for the
 * misspelled domains we actually see in the inbox (gamil.com cost us a real
 * lead: the address was saved exactly as typed and could never be reached).
 * The suggestion is only ever offered; the visitor's own typing is never
 * changed silently.
 */

const KNOWN_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "aol.com",
  "msn.com",
  "live.com",
  "me.com",
  "comcast.net",
  "verizon.net",
  "att.net",
  "sbcglobal.net",
  "protonmail.com",
  "gmx.com",
  "ymail.com",
];

/** Misspellings seen in real inquiries (and their obvious cousins) → the real domain. */
const TYPO_DOMAINS: Record<string, string> = {
  "gamil.com": "gmail.com",
  "gmial.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com",
  "gnail.com": "gmail.com",
  "yahooo.com": "yahoo.com",
  "yaho.com": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotmail.co": "hotmail.com",
  "outlok.com": "outlook.com",
  "outloook.com": "outlook.com",
  "outlook.co": "outlook.com",
  "iclod.com": "icloud.com",
  "icloud.co": "icloud.com",
  "aol.co": "aol.com",
};

/** True when the address is shaped like a deliverable email (one @, a dotted domain). */
export function isValidEmailFormat(email: string) {
  const value = email.trim();
  if (value.length < 3 || value.length > 254) return false;
  const at = value.lastIndexOf("@");
  if (at <= 0 || at !== value.indexOf("@")) return false;
  const domain = value.slice(at + 1);
  return /^[^\s@]+\.[^\s@]{2,}$/.test(domain) && !domain.startsWith(".") && !domain.endsWith(".");
}

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length];
}

/**
 * The address with a corrected domain, or null when the domain looks fine.
 * Catches the known typos first, then any domain one edit away from a major
 * provider (a transposed or dropped letter).
 */
export function suggestEmailCorrection(email: string): string | null {
  const value = email.trim().toLowerCase();
  const at = value.lastIndexOf("@");
  if (at <= 0) return null;
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (!domain || KNOWN_DOMAINS.includes(domain)) return null;
  const known = TYPO_DOMAINS[domain];
  if (known) return `${local}@${known}`;
  const near = KNOWN_DOMAINS.find((candidate) => editDistance(domain, candidate) === 1);
  return near ? `${local}@${near}` : null;
}
