export default function max(values, valueof) {
  if (valueof === undefined) return maxValues(values);
  let max;
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null
        && (max < value || (max === undefined && value >= value))) {
      max = value;
    }
  }
  return max;
}

/**
 * @param {readonly number[]} values
 * @returns {number | undefined}
 * @ensures values.length !== 0 || result === undefined
 * @ensures result === undefined || !Number.isNaN(result)
 */
function maxValues(values) {
  /** @type {number | undefined} */
  let max = undefined;
  for (const value of values) {
    if (value != null
        && ((max === undefined ? NaN : max) < value || (max === undefined && value >= value))) {
      max = value;
    }
  }
  return max;
}
