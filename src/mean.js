export default function mean(values, valueof) {
  if (valueof === undefined) return meanValues(values);
  let count = 0;
  let sum = 0;
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null && (value = +value) >= value) {
      ++count, sum += value;
    }
  }
  if (count) return sum / count;
}

/**
 * @param {readonly number[]} values
 * @returns {number | undefined}
 * @ensures values.length !== 0 || result === undefined
 */
function meanValues(values) {
  let count = 0;
  let sum = 0;
  for (const item of values) {
    const value = +item;
    if (item != null && value >= value) {
      ++count;
      sum += value;
    }
  }
  if (count) return sum / count;
}
