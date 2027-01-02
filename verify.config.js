export default {
  coverage: true,
  checks: [
    { name: 'base', project: './verifyscript.tsconfig.json', isolated: true, mixed: true },
    { name: 'classes', files: ['src/fsum.js'], isolated: true },
  ],
};
