export default function sum(values, valueof) {
  if (valueof === undefined) return sumValues(values);
  let sum = 0;
  let index = -1;
  for (let value of values) {
    if (value = +valueof(value, ++index, values)) {
      sum += value;
    }
  }
  return sum;
}

/**
 * @param {readonly number[]} values
 * @returns {number}
 * @ensures values.length !== 0 || result === 0
 */
function sumValues(values) {
  let sum = 0;
  for (const item of values) {
    const value = +item;
    if (value) {
      sum += value;
    }
  }
  return sum;
}
