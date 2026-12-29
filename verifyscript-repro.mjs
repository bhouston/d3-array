import assert from "node:assert/strict";
import quantile, {quantileIndex} from "./src/quantile.js";

const values = [1, 2, 3, null, null];
const index = quantileIndex(values, 0.5);
assert.equal(quantile(values, 0.5), 2);
assert.equal(index, 2);
assert.equal(values[index], 3);
console.log("Median is 2, but the median index points to 3.");
