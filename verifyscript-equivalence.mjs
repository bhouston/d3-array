import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

if (!process.argv[2]) throw new Error("Pass the path to an unmodified checkout of this study's base revision.");
const original = file => import(pathToFileURL(resolve(process.argv[2], "src", file)));
let seed = 47231;
const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2 ** 32);
let comparisons = 0;
function compare(a, b, ...args) {
  assert.deepStrictEqual(a(...args), b(...args));
  comparisons++;
}
const special = [null, undefined, NaN, -0, +0, 1, -1, Infinity, -Infinity, "2", "10", "", Number.MAX_VALUE];
for (const name of ["count", "sum", "mean", "variance", "min", "max", "minIndex", "maxIndex", "extent", "filter", "every", "some"]) {
  const before = (await original(name + ".js")).default;
  const after = (await import("./src/" + name + ".js")).default;
  const predicate = ["filter", "every", "some"].includes(name);
  for (let n = 0; n < 512; n++) {
    const xs = n < special.length ? [special[n]] : Array.from({length: n % 33}, () =>
      random() < 0.4 ? special[Math.floor(random() * special.length)] : (random() - 0.5) * 100);
    for (const values of [xs, new Set(xs), Float64Array.from(xs)]) {
      if (!predicate) compare(before, after, values);
      compare(before, after, values, (value, i, source) => predicate
        ? source === values && i % 3 === 0 && value > 0
        : +value + i);
    }
  }
}
const {ascendingDefined: before} = await original("sort.js");
const {ascendingDefined: after} = await import("./src/sort.js");
for (const a of special) for (const b of special) compare(before, after, a, b);
console.log(comparisons, "matching results");
