/**
 * VerifyScript contract.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @ensures (result === -1) === (a < b)
 * @ensures (result === 1) === (a > b)
 * @ensures (result === 0) === (a === b)
 * @ensures Number.isNaN(result) === (Number.isNaN(a) || Number.isNaN(b))
 */
export default function ascending(a, b) {
  return a == null || b == null ? NaN : a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
}
