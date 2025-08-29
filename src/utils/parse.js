/**
 * Helpers to classify array items into numbers and alphabets
 */
export function splitData(items = []) {
  const numbers = [];
  const alphabets = [];

  for (const raw of items) {
    const v = String(raw).trim();
    if (v === "") continue;

    // number? allow leading minus, decimals not accepted per typical BFHL
    if (/^-?\d+$/.test(v)) {
      numbers.push(v);
      continue;
    }

    // alphabet? single character A-Z or a-z
    if (/^[A-Za-z]$/.test(v)) {
      alphabets.push(v);
      continue;
    }
  }

  return { numbers, alphabets };
}

export function highestLowercaseAlphabet(alphabets = []) {
  const lowers = alphabets.filter((c) => /[a-z]/.test(c));
  if (lowers.length === 0) return [];
  // pick lexicographically greatest lowercase
  const highest = lowers.sort().at(-1);
  return [highest];
}
