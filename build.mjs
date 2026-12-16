import {build} from 'esbuild';
import fs from 'node:fs/promises';
const result=await build({entryPoints:['src/main.jsx'],bundle:true,minify:true,write:false,format:'iife',target:'es2022',define:{'process.env.NODE_ENV':'"production"'},outdir:'dist',legalComments:'none'});
const js=result.outputFiles.find(f=>f.path.endsWith('.js')).text;
const css=result.outputFiles.find(f=>f.path.endsWith('.css'))?.text||'';
await fs.writeFile('index.html',`<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NanoHire · Карточка кандидата</title><style>${css}</style></head><body><div id="root"></div><script>${js.replaceAll('</script','<\\/script')}</script></body></html>`);
console.log('Built standalone index.html with bundled Ant Design; no CDN required.');
