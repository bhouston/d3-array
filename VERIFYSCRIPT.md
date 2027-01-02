# VerifyScript study of D3 Array

This study checks 27 annotated JavaScript functions and methods in isolation. Other functions and their calls are outside the proofs. The two groups in `verify.config.js` keep the mixed numeric mode local to the first group. Run `pnpm exec vsc check --group classes` to check only the class in `src/fsum.js`.

The base project discovers files with contracts under `src/**/*.js`, except `src/fsum.js`, which the classes group checks separately. The coverage report includes all 151 implementations in these sources, including functions without contracts. Open `coverage/verifyscript/index.html` or read `coverage/verifyscript/coverage.json`.

The median index selected the wrong value when observations were missing. Run `node verifyscript-repro.mjs` with Node 24 or newer to reproduce the observed behavior. The script passes when it observes the bug.

The study branch includes source refactors. Compare its behavior to a separate checkout of the unmodified base revision `24c015e4d894ee44af6cf6a2cc9e300b1885b0d9` with `node verifyscript-equivalence.mjs ../base-checkout` (Node 24 or later).

```sh
pnpm install --frozen-lockfile
pnpm verify
```
