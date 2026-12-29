export default function maxIndex(values, valueof) {
  if (valueof === undefined) return maxIndexValues(values);
  let max;
  let maxIndex = -1;
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null
        && (max < value || (max === undefined && value >= value))) {
      max = value, maxIndex = index;
    }
  }
  return maxIndex;
}

/**
 * @param {readonly number[]} values
 * @returns {int}
 * @ensures -1 <= result && result < values.length
 */
function maxIndexValues(values) {
  /** @type {number | undefined} */
  let max = undefined;
  /** @type {int} */
  let maxIndex = -1;
  /** @type {int} */
  let index = -1;
  for (const value of values) {
    ++index;
    if (value != null
        && ((max === undefined ? NaN : max) < value || (max === undefined && value >= value))) {
      max = value;
      maxIndex = index;
    }
  }
  return maxIndex;
}
