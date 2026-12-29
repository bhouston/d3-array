export default function every(values, test) {
  if (typeof test !== "function") throw new TypeError("test is not a function");
  return everyValues(values, test);
}

/**
 * @param {readonly number[]} values
 * @param {(value: number, index: int, array: readonly number[]) => boolean} test
 * @pure test
 * @returns {boolean}
 * @ensures result === values.every((value, i) => test(value, i, values))
 * @ensures values.length !== 0 || result === true
 */
function everyValues(values, test) {
  /** @type {int} */
  let index = -1;
  for (const value of values) {
    ++index;
    if (!test(value, index, values)) {
      return false;
    }
  }
  return true;
}
