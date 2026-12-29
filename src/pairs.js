export default function pairs(values, pairof = pair) {
  const pairs = [];
  let previous;
  let first = false;
  for (const value of values) {
    if (first) pairs.push(pairof(previous, value));
    previous = value;
    first = true;
  }
  return pairs;
}

/**
 * @param {number} a
 * @param {number} b
 * @returns {number[]}
 * @ensures result.length === 2
 * @ensures Object.is(result[0], a)
 * @ensures Object.is(result[1], b)
 */
export function pair(a, b) {
  return [a, b];
}
