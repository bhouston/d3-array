import min from "./min.js";

export default function transpose(matrix) {
  if (!(n = matrix.length)) return [];
  for (var i = -1, m = min(matrix, length), transpose = new Array(m); ++i < m;) {
    for (var j = -1, n, row = transpose[i] = new Array(n); ++j < n;) {
      row[j] = matrix[j][i];
    }
  }
  return transpose;
}

/**
 * @param {readonly unknown[]} d
 * @returns {int}
 * @ensures result === d.length
 */
function length(d) {
  return d.length;
}
