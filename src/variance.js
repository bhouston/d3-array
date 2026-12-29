export default function variance(values, valueof) {
  if (valueof === undefined) return varianceValues(values);
  let count = 0;
  let delta;
  let mean = 0;
  let sum = 0;
  let index = -1;
  for (let value of values) {
    if ((value = valueof(value, ++index, values)) != null && (value = +value) >= value) {
      delta = value - mean;
      mean += delta / ++count;
      sum += delta * (value - mean);
    }
  }
  if (count > 1) return sum / (count - 1);
}

/**
 * @param {readonly number[]} values
 * @returns {number | undefined}
 * @ensures values.length > 1 || result === undefined
 */
function varianceValues(values) {
  let count = 0;
  let delta = 0;
  let mean = 0;
  let sum = 0;
  for (const item of values) {
    const value = +item;
    if (item != null && value >= value) {
      delta = value - mean;
      ++count;
      mean += delta / count;
      sum += delta * (value - mean);
    }
  }
  if (count > 1) return sum / (count - 1);
}
