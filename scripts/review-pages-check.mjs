import fs from 'node:fs';import crypto from 'node:crypto';import assert from 'node:assert/strict';
import {reviewHub} from './review-hub.mjs';
const base='public/preview/simulator-v2/', raw=fs.readFileSync(base+'data.json'),data=JSON.parse(raw);
assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),'b8794626788a34264b6c657f052d7e1867136949f774e6f8f6a55a8c628550bb');
assert.equal(data.schema,'wahoo.simulator-v2.public/1');assert.equal(data.datasets.length,24);assert.equal(data.datasets.reduce((n,d)=>n+d.samples.length,0),4912);
assert(!/[CW]:[\\/]|file:\/\/|api[_-]?key|BEGIN PRIVATE KEY/i.test(raw.toString()));
for(const name of ['unlock.js','unlock.css','bundle.json','payload.bin'])assert(!fs.existsSync(base+name));
const catalog=JSON.parse(fs.readFileSync('content/review-pages.json'));const body=reviewHub(catalog);
assert.deepEqual(catalog.pages.map(p=>p.id).sort(),['board-3d','simulator-v2','social-cards','videos']);
assert.equal((body.match(/data-review-page=/g)||[]).length,4);
for(const page of catalog.pages.filter(p=>p.publication==='published')){assert(body.includes(page.url));assert(page.url==='/#board-in-3d'||fs.existsSync('dist'+page.url+'index.html'));}
for(const route of ['preview','preview/simulator-v2']){const html=fs.readFileSync('dist/'+route+'/index.html','utf8');assert(html.includes('Review pages'));assert(html.includes('noindex'));assert(!/type=["']password/.test(html));}
assert(fs.readFileSync('dist/index.html','utf8').includes('href="/preview/" aria-label="Review pages"'));
assert(!reviewHub({pages:[{publication:'draft'}]}).includes('data-review-page'));
console.log('PASS: public review routes, manifest, no login, exact allowlisted projection, privacy scan, 24 datasets / 4,912 samples.');

const videoCatalog=JSON.parse(fs.readFileSync('content/review-videos.json'));assert.equal(videoCatalog.videos.length,13);
const hubHTML=fs.readFileSync('dist/preview/index.html','utf8');assert(hubHTML.includes('data-review-page="videos"'));assert.equal((hubHTML.match(/<video /g)||[]).length,0);
const videoHTML=fs.readFileSync('dist/preview/videos/index.html','utf8');assert(videoHTML.includes('/social-cards.css'));assert.equal((videoHTML.match(/data-video-open=/g)||[]).length,13);assert.equal((videoHTML.match(/<video /g)||[]).length,13);
for(const v of videoCatalog.videos){assert(videoHTML.includes(v.url));assert(videoHTML.includes(v.poster));assert(videoHTML.includes('download>Download MP4'));assert(videoHTML.includes('Copy caption + hashtags'));}
const videoReceipt=JSON.parse(fs.readFileSync('docs/review-videos-asset-receipt.json'));assert.equal(videoReceipt.assets.length,42);
for(const asset of videoReceipt.assets){for(const base of ['public','dist']){const bytes=fs.readFileSync(base+asset.url);assert.equal(bytes.length,asset.bytes);assert(bytes.length<25*1024*1024);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),asset.sha256);}}
console.log('PASS: thirteen public films and all verified posters/thumbnails match approved exports; playback markup, downloads, captions and hosting size limit.');

const nativePortraitFilm=videoCatalog.videos.find(v=>v.id==='two-forms-one-wahoo-film');
assert.equal(nativePortraitFilm.width,1080);assert.equal(nativePortraitFilm.height,1440);assert.equal(nativePortraitFilm.seconds,15);assert(nativePortraitFilm.hasAudio);
assert(videoHTML.includes('1080 × 1440 · 3:4 · Original sound design'));
assert(videoHTML.includes('--video-aspect:1080/1440'));assert(videoHTML.includes(nativePortraitFilm.thumbnail));

const evidenceFilm=videoCatalog.videos.find(v=>v.id==='every-study-new-direction-film');assert.equal(evidenceFilm.width,1080);assert.equal(evidenceFilm.height,1440);assert.equal(evidenceFilm.seconds,15);assert(evidenceFilm.scope.includes('Not Hull 02 CFD'));

const labFilm=videoCatalog.videos.find(v=>v.id==='pressure-in-motion-film');assert.equal(labFilm.width,1080);assert.equal(labFilm.height,1440);assert.equal(labFilm.seconds,20);assert(labFilm.scope.includes('Synthetic'));

const cfdFilm=videoCatalog.videos.find(v=>v.id==='read-the-water-cfd-film');assert.equal(cfdFilm.seconds,24);assert.equal(cfdFilm.width,1080);assert.equal(cfdFilm.height,1440);assert.equal(cfdFilm.variants[0].height,1920);assert.equal(cfdFilm.stills.length,3);assert(videoHTML.includes('Download 9:16 MP4'));for(const u of [...cfdFilm.stills,...cfdFilm.variants.map(v=>v.url)])assert(videoHTML.includes(u));

const founderFilm=videoCatalog.videos.find(v=>v.id==='before-the-drawings-film');assert.equal(founderFilm.seconds,75);assert.equal(founderFilm.width,1080);assert.equal(founderFilm.height,1440);assert.equal(founderFilm.stills.length,3);assert(founderFilm.scope.includes('Historical'));assert(founderFilm.transcript.includes('founder and owner'));
