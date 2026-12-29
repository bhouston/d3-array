/**
 * VerifyScript contract.
 * @param {unknown} x
 * @returns {unknown}
 * @ensures Object.is(result, x)
 */
export default function identity(x) {
  return x;
}
