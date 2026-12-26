const BANNED_WORDS = [
  "fuck", "shit", "ass", "bitch", "bastard", "damn", "dick", "cock",
  "pussy", "cunt", "whore", "slut", "fag", "faggot", "nigger", "nigga",
  "retard", "retarded", "rape", "rapist", "molest", "pedophile",
  "killyourself", "kys", "nazi", "holocaust",
];

// Slurs and self-harm phrases get substring matching even across spacing
// tricks ("k y s"); they virtually never occur inside legitimate words.
const STRICT_SUBSTRINGS = [
  "nigger", "nigga", "faggot", "pedophile", "killyourself",
];

// Short tokens like "kys" can't use collapsed-substring matching — innocent
// phrases collapse into them ("spoo**ky s**tories"). Require a word boundary,
// allowing spaced/punctuated letters ("k y s", "k.y.s").
const SHORT_STRICT_RE = /(?:^|[^a-z])k[^a-z]*y[^a-z]*s(?:[^a-z]|$)/;

const LEET_MAP: Record<string, string> = {
  "@": "a", "4": "a", "8": "b", "(": "c", "3": "e",
  "1": "i", "!": "i", "|": "i", "0": "o", "5": "s",
  "$": "s", "7": "t", "+": "t",
};

function mapLeet(text: string): string {
  let result = "";
  for (const ch of text.toLowerCase()) {
    result += LEET_MAP[ch] || ch;
  }
  return result;
}

/** Word-boundary profanity check. Matching whole tokens (not substrings)
 *  avoids Scunthorpe false positives: "embarrassing", "class", "therapist"
 *  and "peacock" are clean, while "ass", "a$$" and "asses" are caught. */
export function containsProfanity(text: string): boolean {
  const leeted = mapLeet(text);
  const tokens = leeted.split(/[^a-z]+/).filter(Boolean);
  for (const token of tokens) {
    for (const word of BANNED_WORDS) {
      // Exact token, or the token is the word plus a short suffix ("asses",
      // "fucking") — but never a longer word that merely contains it.
      if (token === word || (token.startsWith(word) && token.length - word.length <= 3 && /^(s|es|ed|ing|in|er|y)$/.test(token.slice(word.length)))) {
        return true;
      }
    }
  }
  if (SHORT_STRICT_RE.test(leeted)) return true;
  const collapsed = leeted.replace(/[^a-z]/g, "");
  return STRICT_SUBSTRINGS.some((word) => collapsed.includes(word));
}
