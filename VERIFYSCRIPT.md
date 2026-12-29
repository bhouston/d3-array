# VerifyScript study of D3 Array

This study checks the annotated JavaScript functions in isolation. Other functions and their calls are outside the proofs.

The median index selected the wrong value when observations were missing. Run `node verifyscript-repro.mjs` with Node 24 or newer to reproduce the observed behavior. The script passes when it observes the bug.

With the [VerifyScript CLI](https://github.com/bhouston/verifyscript) on your path, run this command from the repository root.

```sh
vsc check --isolated src/ascending.js src/descending.js src/identity.js src/number.js
```
