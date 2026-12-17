import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
// Self-host PDF.js resources; no document data or resource requests go to a third-party CDN.
const root=resolve('public/pdfjs');
rmSync(root,{recursive:true,force:true});
mkdirSync(root,{recursive:true});
for(const folder of ['cmaps','standard_fonts','wasm','iccs']) cpSync(resolve('node_modules/pdfjs-dist',folder),resolve(root,folder),{recursive:true});
