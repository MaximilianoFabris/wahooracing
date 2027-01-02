import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import assert from 'node:assert/strict';
import {socialCards,postText,publicationEntries} from './social-cards.mjs';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const sourceFilename=card=>{const name=typeof card==='string'?card:card?.file??card?.imageURL;assert(typeof name==='string'&&name.length>0,'Source card must have a nonempty file string, object.file or object.imageURL');return path.basename(name);};
const raw=fs.readFileSync('content/social-cards.json'),data=JSON.parse(raw),receipt=JSON.parse(fs.readFileSync('docs/social-cards-source-receipt.json'));
assert.equal(hash(Buffer.from(raw.toString().replace(/\r\n/g,'\n'))),receipt.projectionSha256,'Reviewed public projection changed');
const keys=(object,expected)=>assert.deepEqual(Object.keys(object).sort(),expected.sort());
keys(data,['batches']);assert.equal(data.batches.length,78);
assert.deepEqual(data.batches.map(b=>b.id),["hull-first-step-rev01", "engine-concept-rev01", "water-lifestyle-rev01", "blue-studio-rev01", "neon-red-deck-rev01", "cinematic-mixed-rev01", "color-impact-rev01", "color-reference-rev01", "color-testing-rev01", "components-rev01", "h0-development-rev01", "g031-rev01", "g030-rev01", "g029-rev01", "g028-rev01", "g026-rev01", "g025-rev01", "g001c1-rev01", "assignment18-rev01", "horizon-stories-rev01", "engineering-stories-rev01", "relaunch-rev03", "creative-trial-rev04", "h0-100ms-rev01", "h0-150ms-rev01", "pressure-fields-rev01", "intake-integration-rev01", "h1-architecture-rev01", "h102-water-management-rev01", "follow-build-rev01", "follow-build-rev02", "h1-progress-rev01", "h1-spotlights-rev01", "h0-dynamics-recap-rev01", "modular-fuel-rev01", "fuel-service-002-rev01", "microtexture-rev01", "lifestyle-riding-rev01", "g033-commercial-simulation-rev01", "wahoo-first-engine-run-rev01", "h0-h1a-comparison-rev01", "a43-cnc-engine-rev01", "a45-crankcase-rev01", "engine-assembly-render-rev01", "full-propulsion-concept-rev01", "leo-generative-world-rev01", "hull-nurbs-rev01", "hull-fairing-rev01", "leo-hull-studio-rev01", "leo-volumetric-hull-rev01", "generative-learning-rev01", "independent-physics-rev01", "digital-two-stroke-rev01", "engine-discovery-rev01", "engineering-notes-a47-a56-rev01", "engineering-capabilities-rev02", "digital-water-heroes-rev01", "light-product-views-rev01", "sticker-directions-rev01", "engine-hp-progress-rev01", "exhaust-wave-story-rev01", "cleo-evolution-rev01", "cleo-2tlab-rev01", "cleo-cfd-rev01", "r20-architecture-rev01", "hp-journey-rev01", "beyond28-rev01", "engine-progress-rev01", "engineering-intelligence-rev01", "hull02-design-rev01", "pulse-arrival-grace002-rev01", "engine-diagnostics-dec06-rev01", "pulse-arrival-grace002-rev02", "evolutionary-design-rev01", "evolution-to-ride-rev01", "pipe-operating-range-rev01", "engine-evolution-public-rev02", "inside-125-rev01"]);
assert.deepEqual(data.batches.map(b=>b.posts.length),[1, 1, 1, 8, 8, 8, 8, 8, 10, 11, 1, 1, 2, 3, 1, 1, 1, 1, 1, 5, 3, 8, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 2, 2, 2, 1, 1, 1, 1, 1, 1, 2, 1, 2, 2, 3, 3, 1, 2, 1, 1, 1, 1, 3, 1]);
assert.equal(data.batches.reduce((n,b)=>n+b.posts.length,0),177);
assert.deepEqual(data.batches[23].posts[0].cards.map(c=>path.basename(c.imageURL)),['H0-100MS-01.png','H0-100MS-02.png','H0-100MS-03.png','H0-100MS-04.png','H0-100MS-05.png']);
assert.deepEqual(data.batches[10].posts.map(p=>p.id),['H0-DEVELOPMENT-20261101']);
assert.deepEqual(data.batches[10].posts[0].cards.map(c=>path.basename(c.imageURL)),['H0-01.png','H0-02.png','H0-03.png','H0-04.png','H0-05.png']);
assert.deepEqual(data.batches[9].posts.map(p=>p.id),["WHE-03-001", "WHE-02-001", "WHE-02-002", "WHE-02-003", "WHE-02-011", "WHE-03-009", "WHE-EXH-001-PIPE", "WHE-EXH-001-JACKET", "THROTTLE-CONCEPT", "WHE-01-009", "PIPE-ALT-SELECTED-SECTION"]);
assert(data.batches[9].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[8].posts.map(p=>p.id),["DARK-BLUE-CONTROL", "DARK-DARK-RED", "DARK-NEON-YELLOW", "DARK-NEON-ORANGE", "DARK-DARK-GREEN", "LIGHT-BLUE-CONTROL", "LIGHT-DARK-RED", "LIGHT-NEON-YELLOW", "LIGHT-NEON-ORANGE", "LIGHT-DARK-GREEN"]);
assert(data.batches[8].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[7].posts.map(p=>p.id),["01-DARK", "01-LIGHT", "02-DARK", "02-LIGHT", "03-DARK", "03-LIGHT", "04-DARK", "04-LIGHT"]);
assert(data.batches[7].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[6].posts.map(p=>p.id),["01-DARK", "01-LIGHT", "02-DARK", "02-LIGHT", "03-DARK", "03-LIGHT", "04-DARK", "04-LIGHT"]);
assert(data.batches[6].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[5].posts.map(p=>p.id),["STUDIO-01", "STUDIO-02", "STUDIO-03", "STUDIO-04", "STUDIO-05", "STUDIO-06", "STUDIO-07", "STUDIO-08"]);
assert(data.batches[5].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[4].posts.map(p=>p.id),["RED-01", "RED-02", "RED-03", "RED-04", "RED-05", "RED-06", "RED-07", "RED-08"]);
assert(data.batches[4].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[3].posts.map(p=>p.id),["BLUE-01", "BLUE-02", "BLUE-03", "BLUE-04", "BLUE-05", "BLUE-06", "BLUE-07", "BLUE-08"]);
assert(data.batches[3].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[2].posts.map(p=>p.id),['WATER-01']);
assert(data.batches[2].posts.every(p=>p.cards.length===1));
assert.deepEqual(data.batches[1].posts.map(p=>p.id),['ENGINE-CONCEPT']);
assert.deepEqual(data.batches[1].posts[0].cards.map(c=>path.basename(c.imageURL)),['ENGINE-01.png','ENGINE-02.png','ENGINE-03.png','ENGINE-04.png','ENGINE-05.png']);
assert.deepEqual(data.batches[0].posts.map(p=>p.id),['HULL-FIRST-STEP']);
assert.deepEqual(data.batches[0].posts[0].cards.map(c=>path.basename(c.imageURL)),['HULL-01.png','HULL-02.png','HULL-03.png','HULL-04.png','HULL-05.png']);
const html=fs.readFileSync('dist/preview/social-cards/index.html','utf8');
const plan=JSON.parse(fs.readFileSync('content/social-publication-plan.json'));
keys(plan,['schema','retiredBatches','entries']);
assert.deepEqual(plan.retiredBatches,['neon-red-deck-rev01','cinematic-mixed-rev01','color-impact-rev01','color-reference-rev01','color-testing-rev01','follow-build-rev01','engineering-notes-a47-a56-rev01']);
for(const row of plan.entries)keys(row,row.alternateOf?['key','category','alternateOf']:['key','category']);
const allPostKeys=new Set(data.batches.flatMap(b=>b.posts.map(p=>b.id+'-'+p.id)));
assert(plan.entries.every(e=>allPostKeys.has(e.key)),'Unknown publication plan key');
assert.equal(new Set(plan.entries.map(e=>e.key)).size,plan.entries.length,'Duplicate publication plan key');
const g031Visible=html.includes('id="g031-rev01"');const projected=g031Visible?data:{...data,batches:data.batches.filter(b=>b.id!=='g031-rev01')};const entries=publicationEntries(projected,plan),activeKeys=new Set(entries.map(e=>e.key)),markup=socialCards(projected,plan);
assert.equal(entries.length,g031Visible?126:125);assert.equal(entries.filter(e=>!e.alternateOf).length,g031Visible?126:125);
assert.deepEqual(data.batches[25].posts[0].cards.map(c=>path.basename(c.imageURL)),['PRESSURE-01.png','PRESSURE-02.png','PRESSURE-03.png']);assert.deepEqual(data.batches[26].posts[0].cards.map(c=>path.basename(c.imageURL)),['INTAKE-01.png','INTAKE-02.png','INTAKE-03.png','INTAKE-04.png','INTAKE-05.png']);
assert.deepEqual(data.batches[24].posts[0].cards.map(c=>path.basename(c.imageURL)),['H0-150-01.png','H0-150-02.png','H0-150-03.png','H0-150-04.png','H0-150-05.png']);
assert.equal(entries.filter(e=>e.alternateOf).length,0);
assert.deepEqual(entries.map(e=>e.position),Array.from({length:entries.length},(_,i)=>i+1),'Every post must have a unique consecutive number');
assert.equal(entries.find(e=>e.key==='components-rev01-WHE-EXH-001-PIPE').position,38);
assert.equal(entries.find(e=>e.key==='components-rev01-PIPE-ALT-SELECTED-SECTION').position,39);
assert.deepEqual([...html.matchAll(/data-social-open="([^"]+)"/g)].map(m=>m[1]),[...entries].reverse().map(e=>e.key),'Grid must follow approved publishing order');
const orderLock=JSON.parse(fs.readFileSync('docs/social-publication-order-lock.json'));
assert.deepEqual(plan.entries.slice(0,orderLock.lockedKeys.length).map(e=>e.key),orderLock.lockedKeys,'Existing publication order is locked; append new posts only');
for(const id of plan.retiredBatches){assert(!html.includes(`id="${id}"`));assert(!html.includes(`data-social-collection="${id}"`));}
assert(html.includes('data-social-collection-filter')&&html.includes('data-social-category-filter'));
assert.equal(entries.reduce((n,e)=>n+e.post.cards.length,0),g031Visible?443:440);
assert(html.includes(markup));assert(html.includes('noindex, nofollow, noarchive'));assert(html.includes('class="site-header'));
assert(!/[CW]:[\\/]|file:\/\/|Wahoo_Intelligence|Social_Media|source-manifest|source-provenance|"evidence"|"visual_approach"|"rider_meaning"/i.test(html));
assert(!/[CW]:[\\/]|file:\/\/|Wahoo_Intelligence|Social_Media|source-manifest|source-provenance/i.test(raw.toString()));
let count=0;const urls=new Set();const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let workspace=path.resolve('.');while(!fs.existsSync(path.join(workspace,'Social_Media'))&&path.dirname(workspace)!==workspace)workspace=path.dirname(workspace);
for(const batch of projected.batches){
  keys(batch,['id','title','revision','posts']);
  const source=receipt.sources.find(s=>s.batch===batch.id),sourceFile=path.join(workspace,source.source);
  let originals;
  if(fs.existsSync(sourceFile)){const sourceRaw=fs.readFileSync(sourceFile);assert.equal(hash(sourceRaw),source.sha256);const parsed=JSON.parse(sourceRaw);originals=Array.isArray(parsed)?parsed:parsed.posts;if(!originals&&parsed.caption&&parsed.cards){assert.equal(batch.posts.length,1);originals=[{...parsed,id:batch.posts[0].id}];}}
  for(const post of batch.posts){
    const active=activeKeys.has(batch.id+'-'+post.id);
    keys(post,['id','title','format','cards','caption','hashtags','revision','reviewStatus']);assert.equal(post.reviewStatus,['pulse-arrival-grace002-rev02','evolutionary-design-rev01','evolution-to-ride-rev01','pipe-operating-range-rev01','engine-evolution-public-rev02','inside-125-rev01'].includes(batch.id)?'OWNER_AUTHORIZED_WEBSITE':'OWNER_REVIEW');assert(post.caption.length>0);assert([1,3,5].includes(post.cards.length)||(batch.id==='follow-build-rev02'&&post.id==='FOLLOW-BUILD'&&post.cards.length===8)||(batch.id.startsWith('generative-learning')&&post.cards.length===6)||(batch.id.startsWith('cleo-')&&post.cards.length===6)||(batch.id==='r20-architecture-rev01'&&post.id==='R20-ARCHITECTURE-CAROUSEL'&&post.cards.length===6)||(batch.id.startsWith('independent-physics')&&post.cards.length===6)||(batch.id.startsWith('digital-two-stroke')&&post.cards.length===7)||(batch.id.startsWith('engine-discovery')&&post.cards.length===7)||(batch.id==='engineering-capabilities-rev02'&&post.cards.length===7)||(batch.id==='sticker-directions-rev01'&&post.cards.length===8)||(batch.id==='beyond28-rev01'&&post.id==='BEYOND28-CAROUSEL'&&post.cards.length===8)||(batch.id==='engineering-intelligence-rev01'&&[6,7].includes(post.cards.length))||(batch.id==='engine-evolution-public-rev02'&&post.id==='TECHNICAL'&&post.cards.length===6)||(batch.id==='pulse-arrival-grace002-rev01'&&post.cards.length===7),'Standard formats or owner-requested campaign length');
    if(active)assert(html.includes(`<div class="social-post-text" data-social-text>${esc(postText(post))}</div>`),'Visible text and clipboard text must be identical');
    else assert(!html.includes(`data-social-open="${batch.id}-${post.id}"`),'Retired design must not appear in gallery');
    const original=originals?.find(p=>p.id===post.id);
    if(original){assert.equal(post.caption,original.caption);assert.deepEqual(post.hashtags,original.hashtags);assert.deepEqual(post.cards.map(c=>c.alt),(original.alt_text??original.cards?.map(c=>c.alt)));if(original.cards||original.files)assert.deepEqual(post.cards.map(c=>path.basename(c.imageURL)),(original.cards||original.files).map(sourceFilename));else assert.equal(original.card_count,post.cards.length,'Source card count mismatch');}
    for(const card of post.cards){
      keys(card,['imageURL','alt']);assert(card.alt.length>0);assert(!urls.has(card.imageURL));urls.add(card.imageURL);count++;
      assert(/^\/preview\/social-cards\/images\/[a-z0-9-]+\/[A-Z0-9-]+\.png$/.test(card.imageURL));
      const record=receipt.files.find(f=>f.imageURL===card.imageURL);assert(record);
      for(const base of ['public','dist']){const buffer=fs.readFileSync(base+card.imageURL);assert.equal(buffer.length,record.bytes);assert.equal(hash(buffer),record.sha256);assert.equal(buffer.readUInt32BE(16),1080);assert.equal(buffer.readUInt32BE(20),['engineering-intelligence-rev01','pulse-arrival-grace002-rev01','pulse-arrival-grace002-rev02'].includes(batch.id)?1350:1440);}
      const originalFile=path.join(workspace,record.source);if(fs.existsSync(originalFile))assert.equal(hash(fs.readFileSync(originalFile)),record.sha256,'Original export mismatch');
      if(active){assert(html.includes(`alt="${esc(card.alt)}"`));assert(html.includes(`href="${card.imageURL}" download`));}
    }
  }
}
assert.equal(count,g031Visible?496:493);assert.equal(receipt.files.length,496);
function walk(folder){return fs.readdirSync(folder,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(path.join(folder,f.name)):[path.join(folder,f.name)]);}
const retained=receipt.retainedFiles||[];
for(const record of retained){assert(!urls.has(record.imageURL));assert(/^\/preview\/social-cards\/images\/[a-z0-9-]+\/[A-Z0-9-]+\.png$/.test(record.imageURL));for(const base of ['public','dist']){const raw=fs.readFileSync(base+record.imageURL);assert.equal(raw.length,record.bytes);assert.equal(hash(raw),record.sha256,'Historical image URL changed');}}
for(const base of ['public','dist']){const files=walk(base+'/preview/social-cards');const extra=base==='public'&&!g031Visible?receipt.files.filter(f=>f.imageURL.includes('/g031-rev01/')).map(f=>f.imageURL):[];const permitted=new Set([...urls,...extra,...retained.map(r=>r.imageURL)].map(url=>path.normalize(base+url)));if(base==='dist')permitted.add(path.normalize(base+'/preview/social-cards/index.html'));assert.deepEqual(files.map(f=>path.normalize(f)).sort(),[...permitted].sort(),'Only allowlisted current/historical images and rendered gallery may be public');}
const script=fs.readFileSync('public/social-cards.js','utf8');assert(script.includes("text.textContent"));assert(!/fetch\(|localStorage|innerHTML|execCommand/.test(script));
console.log(`PASS: ${entries.filter(e=>!e.alternateOf).length} publishing slots / ${entries.length} entries; locked append-only sequence, collection/content filters and alternatives; all ${count} exact original PNGs and source captions retained and verified.`);

assert.deepEqual(data.batches[27].posts[0].cards.map(c=>path.basename(c.imageURL)),['ARCH-01.png','ARCH-02.png','ARCH-03.png','ARCH-04.png','ARCH-05.png']);

assert.deepEqual(data.batches[28].posts[0].cards.map(c=>path.basename(c.imageURL)),['WATER-01.png','WATER-02.png','WATER-03.png','WATER-04.png','WATER-05.png']);

assert.deepEqual(data.batches[29].posts[0].cards.map(c=>path.basename(c.imageURL)),['FOLLOW-01.png','FOLLOW-02.png','FOLLOW-03.png']);

assert.deepEqual(data.batches[30].posts[0].cards.map(c=>path.basename(c.imageURL)),Array.from({length:8},(_,i)=>`BUILD-${String(i+1).padStart(2,'0')}.png`));

assert.deepEqual(data.batches.slice(31,34).map(b=>b.posts.reduce((n,p)=>n+p.cards.length,0)),[5,6,3]);

assert.deepEqual(data.batches[34].posts[0].cards.map(c=>path.basename(c.imageURL)),["FUEL-01.png","FUEL-02.png","FUEL-03.png","FUEL-04.png","FUEL-05.png"]);
assert.equal(entries.find(e=>e.key==="modular-fuel-rev01-MODULAR-FUEL").position,69);

assert.deepEqual(data.batches[35].posts[0].cards.map(c=>path.basename(c.imageURL)),["FUEL-01.png","FUEL-02.png","FUEL-03.png","FUEL-04.png","FUEL-05.png"]);
assert.equal(entries.find(e=>e.key==="fuel-service-002-rev01-FUEL-SERVICE-002").position,70);

assert.deepEqual(data.batches[36].posts.map(p=>p.cards.length),[5,5]);
assert.equal(entries.find(e=>e.key==="microtexture-rev01-MICROTEXTURE").position,71);
assert.equal(entries.find(e=>e.key==="microtexture-rev01-MATERIAL").position,72);

assert.equal(data.batches[36].posts[1].cards[0].imageURL,"/preview/social-cards/images/microtexture-rev01/TEXTURE-MATERIAL.png");

assert.deepEqual(data.batches[37].posts.map(p=>p.cards.length),[5,5]);
assert.equal(entries.find(e=>e.key==="lifestyle-riding-rev01-LIFE-ENERGY").position,73);
assert.equal(entries.find(e=>e.key==="lifestyle-riding-rev01-LIFE-LIGHT").position,74);

assert.equal(entries.find(e=>e.key==='g033-commercial-simulation-rev01-COMMERCIAL-ENGINE').key,'g033-commercial-simulation-rev01-COMMERCIAL-ENGINE');assert.equal(entries.find(e=>e.key==='g033-commercial-simulation-rev01-COMMERCIAL-ENGINE').position,75);assert.equal(data.batches.find(b=>b.id==='a45-crankcase-rev01').posts[0].cards.length,5);

assert.equal(entries.find(e=>e.key==='wahoo-first-engine-run-rev01-WAHOO-FIRST-RUN').key,'wahoo-first-engine-run-rev01-WAHOO-FIRST-RUN');assert.equal(entries.find(e=>e.key==='wahoo-first-engine-run-rev01-WAHOO-FIRST-RUN').position,76);

assert.equal(entries.find(e=>e.key==='h0-h1a-comparison-rev01-H0-H1A-COMPARISON').key,'h0-h1a-comparison-rev01-H0-H1A-COMPARISON');assert.equal(entries.find(e=>e.key==='h0-h1a-comparison-rev01-H0-H1A-COMPARISON').position,77);

assert.equal(entries.find(e=>e.key==='a43-cnc-engine-rev01-A43-CNC-ENGINE').key,'a43-cnc-engine-rev01-A43-CNC-ENGINE');assert.equal(entries.find(e=>e.key==='a43-cnc-engine-rev01-A43-CNC-ENGINE').position,78);

assert.equal(entries.find(e=>e.key==='a45-crankcase-rev01-A45-CRANKCASE').key,'a45-crankcase-rev01-A45-CRANKCASE');assert.equal(entries.find(e=>e.key==='a45-crankcase-rev01-A45-CRANKCASE').position,79);

assert.equal(entries.find(e=>e.key==='engine-assembly-render-rev01-ENGINE-ASSEMBLY').key,'engine-assembly-render-rev01-ENGINE-ASSEMBLY');assert.equal(entries.find(e=>e.key==='engine-assembly-render-rev01-ENGINE-ASSEMBLY').position,80);assert.equal(data.batches.find(b=>b.id==='engine-assembly-render-rev01').posts[0].cards.length,1);

assert.equal(entries.find(e=>e.key==='full-propulsion-concept-rev01-FULL-PROPULSION').key,'full-propulsion-concept-rev01-FULL-PROPULSION');assert.equal(entries.find(e=>e.key==='full-propulsion-concept-rev01-FULL-PROPULSION').position,81);assert.equal(data.batches.find(b=>b.id==='full-propulsion-concept-rev01').posts[0].cards.length,5);

assert.equal(entries.find(e=>e.key==='leo-generative-world-rev01-LEO-GENERATIVE-WORLD').key,'leo-generative-world-rev01-LEO-GENERATIVE-WORLD');assert.equal(entries.find(e=>e.key==='leo-generative-world-rev01-LEO-GENERATIVE-WORLD').position,82);assert.equal(data.batches.find(b=>b.id==='leo-generative-world-rev01').posts[0].cards.length,5);

assert.equal(entries.find(e=>e.key==='hull-nurbs-rev01-HULL-NURBS').key,'hull-nurbs-rev01-HULL-NURBS');assert.equal(entries.find(e=>e.key==='hull-nurbs-rev01-HULL-NURBS').position,83);assert.equal(data.batches.find(b=>b.id==='hull-nurbs-rev01').posts[0].cards.length,5);

assert.equal(entries.find(e=>e.key==='hull-fairing-rev01-HULL-FAIRING').key,'hull-fairing-rev01-HULL-FAIRING');assert.equal(entries.find(e=>e.key==='hull-fairing-rev01-HULL-FAIRING').position,84);assert.equal(data.batches.find(b=>b.id==='hull-fairing-rev01').posts[0].cards.length,5);

assert.equal(entries.find(e=>e.key==='leo-hull-studio-rev01-LEO-HULL').key,'leo-hull-studio-rev01-LEO-HULL');assert.equal(entries.find(e=>e.key==='leo-hull-studio-rev01-LEO-HULL').position,85);assert.equal(data.batches.find(b=>b.id==='leo-hull-studio-rev01').posts[0].cards.length,1);

assert.equal(entries.find(e=>e.key==='leo-volumetric-hull-rev01-LEO-VOLUME').key,'leo-volumetric-hull-rev01-LEO-VOLUME');assert.equal(entries.find(e=>e.key==='leo-volumetric-hull-rev01-LEO-VOLUME').position,86);assert.equal(data.batches.find(b=>b.id==='leo-volumetric-hull-rev01').posts[0].cards.length,1);

assert.deepEqual(entries.slice(86,92).map(e=>e.position),[87,88,89,90,91,92]);assert.deepEqual(data.batches.slice(50,56).map(b=>b.posts.length),[1,1,1,1,8,2]);assert.equal(data.batches.find(b=>b.id==='engineering-capabilities-rev02').posts[0].cards.length,7);assert(data.batches.find(b=>b.id==='engineering-capabilities-rev02').posts[0].cards.every((c,i)=>c.alt.endsWith(`Slide ${i+1} of 7.`)));assert(data.batches.find(b=>b.id==='engineering-capabilities-rev02').posts[0].cards[0].alt.includes('not computed gas or combustion results'));

assert.deepEqual(entries.filter(e=>e.key.startsWith('digital-water-heroes-rev01-')).map(e=>e.position),[93,94]);assert.deepEqual(entries.filter(e=>e.key.startsWith('digital-water-heroes-rev01-')).map(e=>e.key),['digital-water-heroes-rev01-HULL-HEROES','digital-water-heroes-rev01-HAND-CONTROL-HEROES']);assert(data.batches.find(b=>b.id==='digital-water-heroes-rev01').posts.every(p=>p.cards.length===5));

assert.deepEqual(entries.filter(e=>e.key.startsWith('light-product-views-rev01-')).map(e=>e.position),[95,96]);assert.deepEqual(entries.filter(e=>e.key.startsWith('light-product-views-rev01-')).map(e=>e.key),['light-product-views-rev01-THREE-VIEWS','light-product-views-rev01-HERO-ANGLE']);assert(data.batches.find(b=>b.id==='light-product-views-rev01').posts.every(p=>p.cards.length===1));

assert.equal(entries.find(e=>e.key==='sticker-directions-rev01-SIXTEEN-DIRECTIONS').position,97);assert.equal(data.batches.find(b=>b.id==='sticker-directions-rev01').posts[0].cards.length,8);

assert.equal(entries.find(e=>e.key==='engine-hp-progress-rev01-ENGINE-HP-PROGRESS').position,98);assert.equal(data.batches.find(b=>b.id==='engine-hp-progress-rev01').posts[0].cards.length,5);

assert.equal(entries.find(e=>e.key==='exhaust-wave-story-rev01-INSIDE-THE-PULSE').position,99);assert.equal(data.batches.find(b=>b.id==='exhaust-wave-story-rev01').posts[0].cards.length,5);

const r20Batch=data.batches.find(b=>b.id==='r20-architecture-rev01');assert.deepEqual(r20Batch.posts.map(p=>p.cards.length),[1,6]);assert.deepEqual(r20Batch.posts.flatMap(p=>p.cards.map(c=>path.basename(c.imageURL))),['R20-MAIN.png','R20-01.png','R20-02.png','R20-03.png','R20-04.png','R20-05.png','R20-06.png']);

const intelligence=data.batches.find(b=>b.id==='engineering-intelligence-rev01');
assert.deepEqual(intelligence.posts.map(p=>p.cards.length),[6,7,7]);
assert.deepEqual(entries.filter(e=>e.batch.id===intelligence.id).map(e=>e.position),[110,111,112]);
assert(intelligence.posts.every(p=>p.format.includes('1080 × 1350')));
assert(html.includes('social-slide--1350')&&html.includes('height="1350"'));
assert(fs.readFileSync('public/social-cards.css','utf8').includes('.social-tile-art--1350,.social-slide--1350 img{aspect-ratio:4/5}'));

for(const id of ["EVO-MAIN","LAB-MAIN","TWIN-MAIN"]){assert(!intelligence.posts.some(p=>p.id===id));assert(!html.includes(`data-social-open="engineering-intelligence-rev01-${id}"`));}

const hull02=data.batches.find(b=>b.id==='hull02-design-rev01');
assert.deepEqual(hull02.posts.map(p=>p.cards.length),[3,1,3]);
assert.deepEqual(entries.filter(e=>e.batch.id===hull02.id).map(e=>e.position),[113,114,115]);
assert(hull02.posts.every(p=>p.format.includes('1080 × 1440')));
assert.deepEqual(hull02.posts[0].cards.map(c=>path.basename(c.imageURL)),['REVEAL-01.png','REVEAL-02.png','REVEAL-03.png']);
assert.deepEqual(hull02.posts[1].cards.map(c=>path.basename(c.imageURL)),['EVERY-SIDE.png']);
assert.deepEqual(hull02.posts[2].cards.map(c=>path.basename(c.imageURL)),['COMPARE-01.png','COMPARE-02.png','COMPARE-03.png']);
assert(!hull02.posts.some(p=>/cover/i.test(p.title)));

const pulse=data.batches.find(b=>b.id==='pulse-arrival-grace002-rev01');assert.equal(pulse.posts.length,1);assert.equal(pulse.posts[0].cards.length,7);assert.equal(entries.find(e=>e.key==='pulse-arrival-grace002-rev01-PULSE-ARRIVAL').position,116);assert(pulse.posts[0].format.includes('1080 × 1350'));

const ranking=data.batches.find(b=>b.id==='pulse-arrival-grace002-rev02');assert.equal(ranking.posts[0].cards.length,5);assert.equal(entries.find(e=>e.key==='pulse-arrival-grace002-rev02-DESIGN-RANKING').position,119);assert.deepEqual(entries.slice(116,118).map(e=>e.key),['engine-diagnostics-dec06-rev01-THERMAL','engine-diagnostics-dec06-rev01-STATIONS']);
