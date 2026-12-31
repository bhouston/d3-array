/**
 * @param {readonly number[]} source
 * @param {readonly int[]} keys
 * @returns {(number | undefined)[]}
 * @requires keys.every(key => 0 <= key && key < source.length)
 * @ensures result.length === keys.length
 * @ensures result.every((value, i) => Object.is(value, source[keys[i]]))
 */
export default function permute(source, keys) {
  return Array.from(keys, key => source[key]);
}
