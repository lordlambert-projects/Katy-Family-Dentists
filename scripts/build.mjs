import {build} from 'esbuild';
import {readFile,writeFile,mkdir,rm,cp} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {routePaths,renderMain,metaFor,header,footer,overlays} from '../src/pages/render.js';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),dist=path.join(root,'dist');
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});
const template=await readFile(path.join(root,'src/index.template.html'),'utf8');
const result=await build({entryPoints:[path.join(root,'src/js/app.js'),path.join(root,'src/css/site.css')],bundle:true,minify:true,sourcemap:false,outdir:path.join(dist,'assets'),entryNames:'[name]-[hash]',assetNames:'[name]-[hash]',metafile:true,loader:{'.png':'file','.webp':'file'}});
const outputs=Object.keys(result.metafile.outputs).map(x=>path.relative(dist,path.resolve(root,x)).replaceAll('\\','/'));
const js=outputs.find(x=>x.endsWith('.js')),css=outputs.find(x=>x.endsWith('.css'));
if(!js||!css)throw new Error('Build bundles were not generated');
await cp(path.join(root,'public'),dist,{recursive:true});
const fill=(route,meta,main)=>template.replace('__TITLE__',meta.title).replace('__DESCRIPTION__',meta.description).replace('__CSS__',css).replace('__JS__',js).replace('__PATH__',route).replace('__HEADER__',header()).replace('__MAIN__',main).replace('__FOOTER__',footer()).replace('__OVERLAYS__',overlays());
for(const route of routePaths){const meta=metaFor(route),html=fill(route,meta,renderMain(route));const dir=route==='/'?dist:path.join(dist,route.slice(1));await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),html)}
await writeFile(path.join(dist,'404.html'),fill('/404',{title:'Page not found | Katy Family Dentists',description:'Return to the Katy Family Dentists concept homepage.'},renderMain('/404')));

// Keep a complete static copy at the project root so VS Code Live Server can
// open index.html directly while Vercel and production hosting continue to use dist/.
const rootEntries=['404.html','assets','brand','images','icons',...new Set(routePaths.filter(route=>route!=='/').map(route=>route.split('/')[1]))];
for(const entry of rootEntries)await rm(path.join(root,entry),{recursive:true,force:true});
for(const entry of rootEntries)await cp(path.join(dist,entry),path.join(root,entry),{recursive:true,force:true});
await cp(path.join(dist,'index.html'),path.join(root,'index.html'));
console.log(`Built ${routePaths.length} routes to dist/ and refreshed the Live Server files at the project root`);
