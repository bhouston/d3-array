export default function extent(values, valueof) {
  let min;
  let max;
  if (valueof === undefined) return extentValues(values);
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null) {
      if (min === undefined) {
        if (value >= value) min = max = value;
      } else {
        if (min > value) min = value;
        if (max < value) max = value;
      }
    }
  }
  return [min, max];
}

/**
 * @param {readonly number[]} values
 * @returns {(number | undefined)[]}
 * @ensures result.length === 2
 */
function extentValues(values) {
  /** @type {number | undefined} */
  let min = undefined;
  /** @type {number | undefined} */
  let max = undefined;
  for (const value of values) {
    if (value != null) {
      if (min === undefined) {
        if (value >= value) {
          min = value;
          max = value;
        }
      } else {
        if (min > value) min = value;
        if (max !== undefined && max < value) max = value;
      }
    }
  }
  return [min, max];
}
