export default function min(values, valueof) {
  if (valueof === undefined) return minValues(values);
  let min;
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null
        && (min > value || (min === undefined && value >= value))) {
      min = value;
    }
  }
  return min;
}

/**
 * @param {readonly number[]} values
 * @returns {number | undefined}
 * @ensures values.length !== 0 || result === undefined
 * @ensures result === undefined || !Number.isNaN(result)
 */
function minValues(values) {
  /** @type {number | undefined} */
  let min = undefined;
  for (const value of values) {
    if (value != null
        && ((min === undefined ? NaN : min) > value || (min === undefined && value >= value))) {
      min = value;
    }
  }
  return min;
}
