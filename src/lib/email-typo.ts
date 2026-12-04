// Catches common email domain typos ("gamil.com", "yaho.com", "gmail.con") so the form
// can ask "Did you mean ...?". It only suggests; it never blocks a submit.

const COMMON_DOMAINS = [
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com",
  "live.com", "msn.com", "comcast.net", "verizon.net", "att.net", "me.com",
];

// Real domains that sit one letter away from a common one. Never "correct" these.
const KNOWN_REAL = new Set([
  ...COMMON_DOMAINS, "mail.com", "gmx.com", "ymail.com", "mac.com", "aim.com",
  "proton.me", "protonmail.com", "rocketmail.com", "googlemail.com", "outlook.co.uk",
  "yahoo.co.uk", "hotmail.co.uk",
]);

/** Edit distance where swapping two neighbouring letters counts as one edit. */
function distance(a: string, b: string) {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/** Returns the corrected address, or null when the address looks fine. */
export function suggestEmail(email: string): string | null {
  const trimmed = email.trim();
  const at = trimmed.lastIndexOf("@");
  if (at < 1 || at === trimmed.length - 1) return null;
  const local = trimmed.slice(0, at);
  const domain = trimmed.slice(at + 1).toLowerCase();
  if (KNOWN_REAL.has(domain)) return null;

  // "gmail" or "gmail." with no ending.
  const bare = domain.replace(/\.$/, "");
  const noEnding = COMMON_DOMAINS.find((common) => common.split(".")[0] === bare);
  if (noEnding) return `${local}@${noEnding}`;

  let best: string | null = null;
  let bestScore = Infinity;
  for (const common of COMMON_DOMAINS) {
    const score = distance(domain, common);
    const allowed = common.length >= 9 ? 2 : 1;
    if (score > 0 && score <= allowed && score < bestScore) {
      best = common;
      bestScore = score;
    }
  }
  return best ? `${local}@${best}` : null;
}

/** Basic shape check: something@something.something */
export function looksLikeEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}
