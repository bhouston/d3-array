export default function count(values, valueof) {
  if (valueof === undefined) return countValues(values);
  let count = 0;
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null && (value = +value) >= value) {
      ++count;
    }
  }
  return count;
}

/**
 * @param {readonly number[]} values
 * @returns {int}
 * @ensures 0 <= result && result <= values.length
 */
function countValues(values) {
  /** @type {int} */
  let count = 0;
  for (const item of values) {
    const value = +item;
    if (item != null && value >= value) {
      ++count;
    }
  }
  return count;
}
