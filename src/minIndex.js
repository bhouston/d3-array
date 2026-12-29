export default function minIndex(values, valueof) {
  if (valueof === undefined) return minIndexValues(values);
  let min;
  let minIndex = -1;
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null
        && (min > value || (min === undefined && value >= value))) {
      min = value, minIndex = index;
    }
  }
  return minIndex;
}

/**
 * @param {readonly number[]} values
 * @returns {int}
 * @ensures -1 <= result && result < values.length
 */
function minIndexValues(values) {
  /** @type {number | undefined} */
  let min = undefined;
  /** @type {int} */
  let minIndex = -1;
  /** @type {int} */
  let index = -1;
  for (const value of values) {
    ++index;
    if (value != null
        && ((min === undefined ? NaN : min) > value || (min === undefined && value >= value))) {
      min = value;
      minIndex = index;
    }
  }
  return minIndex;
}
