# VerifyScript study of D3 Array

This study checks 27 annotated JavaScript functions and methods in isolation. Other functions and their calls are outside the proofs. A second configuration, `verify.classes.config.js`, checks the class in `src/fsum.js`.

The median index selected the wrong value when observations were missing. Run `node verifyscript-repro.mjs` with Node 24 or newer to reproduce the observed behavior. The script passes when it observes the bug.

The study branch includes source refactors. Compare its behavior to a separate checkout of the unmodified base revision `24c015e4d894ee44af6cf6a2cc9e300b1885b0d9` with `node verifyscript-equivalence.mjs ../base-checkout` (Node 24 or later).

```sh
pnpm verify
```
