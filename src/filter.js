export default function filter(values, test) {
  if (typeof test !== "function") throw new TypeError("test is not a function");
  return filterValues(values, test);
}

/**
 * @param {readonly number[]} values
 * @param {(value: number, index: int, array: readonly number[]) => boolean} test
 * @pure test
 * @returns {number[]}
 * @ensures result.length <= values.length
 */
function filterValues(values, test) {
  /** @type {number[]} */
  const array = [];
  /** @type {int} */
  let index = -1;
  for (const value of values) {
    ++index;
    if (test(value, index, values)) {
      array.push(value);
    }
  }
  return array;
}
