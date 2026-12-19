---
'@dskripchenko/markdown-editor': patch
---

Types for `require()` under `moduleResolution: node16` and `nodenext`: the build also writes `dist/index.d.cts`, and `exports["."]` gives `import` and `require` their own `types`. Before, a CommonJS host read `index.d.ts` as ESM ("Masquerading as ESM"). CI now also runs on Node 26 and checks the package with publint and arethetypeswrong.
