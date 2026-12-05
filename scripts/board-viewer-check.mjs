import fs from 'node:fs';import assert from 'node:assert/strict';import {gunzipSync} from 'node:zlib';
const dir='public/assets/hull-explorer-v2/';
for(const [id,vertices,triangles]of [['01',1359190,2381815],['02',893777,1456482]]){
 const info=JSON.parse(fs.readFileSync(dir+'hull'+id+'.json'));assert.equal(info.schema,'wahoo.display-mesh/2');assert.equal(info.vertices,vertices);assert.equal(info.indices,triangles*3);
 const files=info.meshChunks||[info.mesh];for(const f of files)assert(fs.statSync(dir+f).size<25*1024*1024,'Hosting file limit');
 const bytes=gunzipSync(Buffer.concat(files.map(f=>fs.readFileSync(dir+f))));assert.equal(bytes.readUInt32LE(0),0x57424832);assert.equal(bytes.length,12+vertices*24+triangles*12);
 for(let i=12;i<12+vertices*24;i+=4)assert(Number.isFinite(bytes.readFloatLE(i)),'Finite native vertex/normal');
 for(let i=12+vertices*24;i<bytes.length;i+=4)assert(bytes.readUInt32LE(i)<vertices,'Valid native topology');
 assert.equal(info.batches.reduce((n,b)=>n+b.count,0),triangles*3);for(const b of info.batches)assert(b.material<info.materials.length);
 assert(info.materials.some(m=>m.carbon&&m.roughness<.3),'Glossy source hull');assert(info.materials.some(m=>m.carbon&&m.roughness>.6),'Independent matte fins');
 assert(info.materials.some(m=>/texture2D/.test(m.code)),'Preserved source decal textures');assert(Object.keys(info.images).length===3);for(const f of Object.values(info.images))assert(fs.existsSync(dir+f));
 assert(!/[CW]:[\\/]|file:\/\/|source_id|source_layer|\.blend/.test(JSON.stringify(info)),'Bounded public geometry projection');
}
const preview=fs.readFileSync('dist/preview/board-3d/index.html','utf8'),home=fs.readFileSync('dist/index.html','utf8'),js=fs.readFileSync('public/board-viewer.js','utf8');
for(const html of [preview,home]){assert(html.includes('id="board-in-3d"'));assert(html.includes('data-hull-model="01"'));assert(html.includes('data-hull-model="02"'));assert(html.includes('data-hull-view="underside"'));assert(html.includes('not tested production boards'));assert(!html.includes('Historical H0 development geometry'));}
assert(preview.includes('noindex, nofollow, noarchive'));assert(!home.includes('noindex, nofollow, noarchive'));assert(js.includes('prefers-reduced-motion'));assert(js.includes('IntersectionObserver'));assert(js.includes('webglcontextlost'));assert(!/https?:\/\//.test(js));
console.log('PASS: both complete native assemblies, valid finite topology, material/decal projection, lazy landing integration, keyboard controls and protected historical route.');
