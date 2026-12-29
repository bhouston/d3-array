export default function some(values, test) {
  if (typeof test !== "function") throw new TypeError("test is not a function");
  return someValues(values, test);
}

/**
 * @param {readonly number[]} values
 * @param {(value: number, index: int, array: readonly number[]) => boolean} test
 * @pure test
 * @returns {boolean}
 * @ensures result === values.some((value, i) => test(value, i, values))
 * @ensures values.length !== 0 || result === false
 */
function someValues(values, test) {
  /** @type {int} */
  let index = -1;
  for (const value of values) {
    ++index;
    if (test(value, index, values)) {
      return true;
    }
  }
  return false;
}
