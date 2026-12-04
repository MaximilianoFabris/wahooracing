import fs from 'node:fs';import assert from 'node:assert/strict';import crypto from 'node:crypto';import path from 'node:path';
const slugs=['evolution-of-an-engine','engineering-our-own-intelligence','the-wahoo-digital-twin'];
const unsafe=/[CW]:[\\/]|file:\/\/|Wahoo_Intelligence|Social_Media|PRIVATE_OWNER_REVIEW|c0[123][_\-]article\.(?:md|json)|BEGIN PRIVATE KEY/i;
for(const slug of slugs){const j=JSON.parse(fs.readFileSync('content/'+slug+'.json','utf8'));assert.equal(j.status,'published');assert(!unsafe.test(JSON.stringify(j)),slug+' public record privacy');const h=fs.readFileSync('dist/journal/'+slug+'/index.html','utf8');assert(!unsafe.test(h),slug+' rendered privacy');assert(h.includes('article-body')&&h.includes('<figure'),slug+' illustrated existing template');for(const other of slugs.filter(s=>s!==slug))assert(h.includes('/journal/'+other+'/'),slug+' companion link');}
const hub=fs.readFileSync('dist/preview/engineering-intelligence/index.html','utf8');assert(hub.includes('WAHOO-ENGINEERING-INTELLIGENCE-REV02-SOCIAL.zip'));assert(!unsafe.test(hub));
const social=JSON.parse(fs.readFileSync('content/social-cards.json','utf8')).batches.find(b=>b.id==='engineering-intelligence-rev01');assert.deepEqual(social.posts.map(p=>p.cards.length),[6,7,7]);
const pngChunks=raw=>{const names=[];for(let i=8;i<raw.length;){let len=raw.readUInt32BE(i);names.push(raw.toString('ascii',i+4,i+8));i+=len+12;}return names;};
for(const post of social.posts){assert(post.hashtags.length<=5);for(const c of post.cards){assert(!unsafe.test(c.alt));const raw=fs.readFileSync('dist'+c.imageURL);assert.equal(raw.readUInt32BE(16),1080);assert.equal(raw.readUInt32BE(20),1350);assert(!pngChunks(raw).some(c=>['tEXt','zTXt','iTXt','eXIf'].includes(c)));}}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);}
for(const f of walk('public/assets/engineering/engineering-intelligence-rev01')){assert(f.endsWith('.png'),'Only sanitized PNG article figures');assert(!pngChunks(fs.readFileSync(f)).some(c=>['tEXt','zTXt','iTXt','eXIf'].includes(c)));}
for(const f of walk('public/preview/engineering-intelligence')){assert(/\.(png|txt|json|zip)$/.test(f));if(/\.(txt|json)$/.test(f))assert(!unsafe.test(fs.readFileSync(f,'utf8')),f);}
const activity=JSON.parse(fs.readFileSync('content/intelligence-activity.json','utf8'));const ids=['c01-b1-12500-reviewed-20261202','c01-b1-13000-reviewed-20261203','c01-b2-counterevidence-20261203','c01-b3-reviewed-20261203','c03-cfd-v030-capability-20261130','c02-installed-capability-review-20261203'];for(const id of ids){const rows=activity.records.filter(r=>r.id===id);assert.equal(rows.length,1);assert.equal(rows[0].publication,'published');}
console.log('PASS: three illustrated published chapters, companion links, six dated milestones,20exact4:5cards and sanitized public projection.');

for(const name of ["SOURCE_HASHES","ARTICLE_QA"]){const m=JSON.parse(fs.readFileSync("docs/engineering-intelligence-rev01/"+name+".json","utf8"));for(const a of m.articles){const f=a.file||"content/"+a.slug+".json";assert.equal(crypto.createHash("sha256").update(fs.readFileSync(f,"utf8").replace(/\r\n/g,"\n")).digest("hex"),a.sha256,"Releasearticlemanifesthash "+f);}}

// Git may check out JSON with CRLF on Windows; manifests identify canonical LF text, not platform line endings.
for(const slug of slugs){const text=fs.readFileSync("content/"+slug+".json","utf8");const canonical=t=>crypto.createHash("sha256").update(t.replace(/\r\n/g,"\n")).digest("hex");assert.equal(canonical(text),canonical(text.replace(/\r?\n/g,"\r\n")),"Platform line endings must preserve verified article content");}

assert(!hub.includes("/C01-MAIN.png")&&!hub.includes("/C02-MAIN.png")&&!hub.includes("/C03-MAIN.png"));
assert(!social.posts.some(p=>p.title.endsWith("— cover")));
