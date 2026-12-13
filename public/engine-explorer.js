const root=document.querySelector('[data-engine-explorer]');
if(root){
 const get=name=>root.querySelector(`[data-ee-${name}]`),form=get('filters'),fields=form.elements;
 const num=new Intl.NumberFormat('en-GB',{maximumFractionDigits:4}),NS='http://www.w3.org/2000/svg';
 const finite=value=>typeof value==='number'&&Number.isFinite(value);
 const text=value=>value===null||value===undefined||value===''?'Unavailable':String(value);
 const fmt=value=>finite(value)?num.format(value):'Unavailable';
 const exact=value=>finite(value)?String(value):'Unavailable';
 const tick=value=>value!==0&&(Math.abs(value)<.001||Math.abs(value)>=1e6)?value.toExponential(2):new Intl.NumberFormat('en-GB',{maximumSignificantDigits:4}).format(value);
 const el=(tag,value,cls)=>{const node=document.createElement(tag);if(value!==undefined)node.textContent=text(value);if(cls)node.className=cls;return node;};
 const svg=(tag,attrs={},value)=>{const node=document.createElementNS(NS,tag);for(const [key,item] of Object.entries(attrs))node.setAttribute(key,String(item));if(value!==undefined)node.textContent=String(value);return node;};
 const button=(label,callback,cls)=>{const node=el('button',label,cls);node.type='button';node.addEventListener('click',callback);return node;};
 const metrics={brakeKw:{label:'Brake power',unit:'kW'},indicatedKw:{label:'Indicated power',unit:'kW'},torqueNm:{label:'Torque',unit:'N·m'},imepBar:{label:'IMEP',unit:'bar'}};
 let data,familyMap,caseMap,edges=[],familyEdges=[],matches=[],page=0,selected=null,comparison=[],focus='',zoom=1,showAll=false,atlasSize={width:1000,height:400};
 const pageSize=25;
 const familyName=id=>familyMap.get(id)?.label||'Family not recorded';
 const sourceName=id=>data.sources.find(source=>source.id===id)?.label||'Source not described';
 const protocolLabel=item=>typeof item.protocol==='string'&&item.protocol.trim()?item.protocol:'Protocol not recorded';
 const recordLabel=item=>typeof item.recordKind==='string'&&item.recordKind.trim()?item.recordKind:'Record type not specified';
 const executionLabel=item=>item.isExecution===true?'Execution record':item.isExecution===false?'Source occurrence · not a separate execution':'Execution identity not recorded';
 const comparisonLabel=item=>`${item.label||item.id} · ${protocolLabel(item)}`;
 function option(select,value,label){const node=el('option',label);node.value=value;select.append(node);}
 function descendants(id){const ids=new Set([id]);let changed=true;while(changed){changed=false;for(const edge of familyEdges)if(edge.kind==='membership'&&ids.has(edge.from)&&!ids.has(edge.to)){ids.add(edge.to);changed=true;}}return ids;}
 function familyMembers(id){const ids=descendants(id);return data.cases.filter(item=>ids.has(item.familyId));}
 function dateLabel(item){if(!item.date||item.datePrecision==='unknown')return 'Date not recorded';return String(item.date)+(item.datePrecision==='day'?' · day only':'');}
 function applyFilters(){
  const terms=fields.query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean),allowed=fields.family.value?descendants(fields.family.value):null;
  matches=data.cases.filter(item=>{
   const warning=fields.warning.value;
   return (!fields.origin.value||item.origin===fields.origin.value)&&(!fields.solver.value||item.solver===fields.solver.value)&&(!allowed||allowed.has(item.familyId))&&(!fields.status.value||item.status===fields.status.value)&&(!fields.kind.value||item.kind===fields.kind.value)&&(!warning||(warning==='present'&&finite(item.warnings)&&item.warnings>0)||(warning==='zero'&&item.warnings===0)||(warning==='unknown'&&!finite(item.warnings)))&&terms.every(term=>[item.id,item.label,...(item.aliases||[]),item.campaign,familyName(item.familyId),protocolLabel(item),recordLabel(item),executionLabel(item),...(item.notes||[])].join(' ').toLocaleLowerCase().includes(term));
  });page=0;renderTable();
 }
 function renderTable(){
  const rows=document.createDocumentFragment();
  for(const item of matches.slice(page*pageSize,(page+1)*pageSize)){
   const tr=el('tr');tr.setAttribute('aria-selected',String(selected===item.id));
   const name=el('td'),open=button(item.label||item.id,()=>selectCase(item.id,true),'ee-case-link');name.append(open,el('small',familyName(item.familyId)),el('small',protocolLabel(item)));tr.append(name);
   const origin=el('td',item.origin);origin.append(el('small',item.solver));tr.append(origin);
   const status=el('td',item.status);status.append(el('small',item.kind),el('small',recordLabel(item)),el('small',executionLabel(item)));tr.append(status,el('td',String((item.points||[]).length)),el('td',fmt(item.warnings)));
   const compare=el('td'),add=button(comparison.includes(item.id)?'✓ Added':'+ Compare',()=>toggleCompare(item.id),'ee-compare-button');add.setAttribute('aria-pressed',String(comparison.includes(item.id)));add.setAttribute('aria-label',`${comparison.includes(item.id)?'Remove':'Compare'} ${item.label||item.id}`);compare.append(add);tr.append(compare);rows.append(tr);
  }
  if(!matches.length){const tr=el('tr'),cell=el('td','No recorded cases match these filters. Clear filters or choose another family.');cell.colSpan=6;tr.append(cell);rows.append(tr);}
  get('rows').replaceChildren(rows);get('results').textContent=`${num.format(matches.length)} of ${num.format(data.cases.length)} catalogue records${fields.family.value?' · includes catalogue subfamilies':''}. Summary occurrences may repeat an execution; counts are not execution totals or unique designs.`;
  get('page').textContent=matches.length?`${page*pageSize+1}–${Math.min((page+1)*pageSize,matches.length)} of ${num.format(matches.length)}`:'0 cases';get('prev').disabled=page===0;get('next').disabled=(page+1)*pageSize>=matches.length;
 }
 function selectCase(id,moveFocus=false){
  const item=caseMap.get(id);if(!item)return;selected=id;
  const url=new URL(location.href);url.searchParams.set('case',id);history.replaceState(null,'',url);
  const detail=get('case');detail.replaceChildren(el('p',`${item.origin||'Unknown'} / ${item.kind||'Case'} / ${item.status||'Unknown status'}`,'eyebrow'),el('h3',item.label||item.id));
  const facts=el('dl');for(const [name,value] of [['Family',familyName(item.familyId)],['Solver',item.solver],['Protocol',protocolLabel(item)],['Record type',recordLabel(item)],['Execution identity',executionLabel(item)],['Campaign',item.campaign],['Recorded date',dateLabel(item)],['Admission',item.admission],['Warning count',fmt(item.warnings)],['Detonation record',finite(item.detonation)?`${fmt(item.detonation)} · recorded indicator, not a clean-run guarantee`:'Unavailable'],['Sample rows',(item.points||[]).length],['Record identifier',item.id]]){const fact=el('div');fact.append(el('dt',name),el('dd',value));facts.append(fact);}detail.append(facts);
  if(item.aliases?.length)detail.append(el('p',`Also recorded as: ${item.aliases.join(' · ')}`));
  if(item.notes?.length){const notes=el('ul');item.notes.forEach(note=>notes.append(el('li',note)));detail.append(notes);}
  const actions=el('div',undefined,'ee-case-actions');actions.append(button(comparison.includes(id)?'Remove from comparison':'Add to comparison',()=>toggleCompare(id)));
  const share=el('a','Link to this case ↗');share.href=url.href;actions.append(share);detail.append(actions);
  const relations=edges.filter(edge=>edge.from===id||edge.to===id);
  if(relations.length){const block=el('details');block.append(el('summary','Recorded relationships'));const ul=el('ul');relations.forEach(edge=>{const other=edge.from===id?edge.to:edge.from;ul.append(el('li',`${edge.kind}: ${edge.from===id?'to':'from'} ${caseMap.get(other)?.label||familyMap.get(other)?.label||other}${edge.label?` — ${edge.label}`:''}`));});block.append(ul);detail.append(block);}
  const sources=el('p',`Sources: ${(item.sourceIds||[]).map(sourceName).join(' · ')||'Source description unavailable'}`);detail.append(sources);
  const samples=el('details');samples.append(el('summary',`All ${num.format((item.points||[]).length)} recorded operating points`));const scroll=el('div',undefined,'ee-table-scroll');scroll.append(sampleTable([item],null));samples.append(scroll);detail.append(samples);renderTable();
  if(moveFocus){detail.focus({preventScroll:true});detail.scrollIntoView({behavior:'auto',block:'start'});}
 }
 function toggleCompare(id){
  if(comparison.includes(id))comparison=comparison.filter(value=>value!==id);else if(comparison.length<3)comparison.push(id);else{get('compare-note').textContent='Three cases are selected. Remove one before adding another.';return;}
  renderComparison();renderTable();if(selected)selectCase(selected);
 }
 function sampleTable(items,metric){
  const table=el('table'),caption=el('caption',metric?`Exact samples · ${metrics[metric].label} (${metrics[metric].unit})`:'All recorded metrics. Missing values are unavailable; repeated RPM rows are retained.');table.append(caption);
  const head=el('thead'),row=el('tr'),columns=metric?[['rpm','RPM'],[metric,`${metrics[metric].label} (${metrics[metric].unit})`]]:[['rpm','RPM'],...Object.entries(metrics).map(([key,value])=>[key,`${value.label} (${value.unit})`]),['detonation','Detonation indicator']];
  row.append(el('th','Case'));columns.forEach(([,label])=>row.append(el('th',label)));[...row.children].forEach(cell=>cell.scope='col');head.append(row);table.append(head);
  const body=el('tbody');items.forEach(item=>(item.points||[]).forEach(point=>{const tr=el('tr');tr.append(el('td',comparisonLabel(item)));columns.forEach(([key])=>tr.append(el('td',exact(point[key]))));body.append(tr);}));if(!body.children.length){const tr=el('tr'),td=el('td','No operating points recorded.');td.colSpan=columns.length+1;tr.append(td);body.append(tr);}table.append(body);return table;
 }
 function renderComparison(){
  const items=comparison.map(id=>caseMap.get(id)).filter(Boolean),metric=get('metric').value,info=metrics[metric],selection=get('selection');selection.replaceChildren();
  items.forEach((item,i)=>{const li=el('li'),key=el('i',undefined,`ee-series-key ee-series-${i}`);key.setAttribute('aria-hidden','true');li.append(key,el('span',`${i+1} / ${comparisonLabel(item)}`));const remove=button('×',()=>toggleCompare(item.id));remove.setAttribute('aria-label',`Remove ${comparisonLabel(item)} from comparison`);li.append(remove);selection.append(li);});
  get('samples').replaceChildren(sampleTable(items,metric));const plot=get('plot'),width=Math.max(300,Math.min(1000,Math.round(plot.getBoundingClientRect?.().width||1000))),compact=width<600,height=compact?340:460;plot.setAttribute('viewBox',`0 0 ${width} ${height}`);plot.replaceChildren(svg('title',{id:'ee-plot-title'},`${info.label} (${info.unit}) against RPM${items.length?' · '+items.map(comparisonLabel).join(' / '):''}`),svg('desc',{id:'ee-plot-desc'},'Only recorded samples are shown. Protocols retain separate labelled curves and are not merged. The table below contains exact RPM and metric values. Missing values break lines; repeated RPM cases use scatter points.'));
  const points=items.flatMap(item=>(item.points||[]).filter(point=>finite(point.rpm)&&finite(point[metric])));
  if(!points.length){plot.append(svg('text',{x:width/2,y:height/2,'text-anchor':'middle'},items.length?'No recorded samples for this metric.':compact?'Choose up to three records below.':'Choose up to three cases from the catalogue.'));get('compare-note').textContent=items.length?`${info.label} is unavailable for the selected cases. Missing values have not been replaced with zero.`:'Select cases from the catalogue to compare.';return;}
  const left=compact?60:85,right=width-(compact?22:35),top=30,bottom=height-(compact?65:80),rawMin=Math.min(...points.map(point=>point.rpm)),rawMax=Math.max(...points.map(point=>point.rpm)),xmin=rawMin===rawMax?rawMin-500:rawMin,xmax=rawMin===rawMax?rawMax+500:rawMax;
  let ymin=Math.min(0,...points.map(point=>point[metric])),ymax=Math.max(0,...points.map(point=>point[metric]));if(ymin===ymax){ymin-=1;ymax+=1;}const pad=(ymax-ymin)*.08;ymax+=pad;if(ymin<0)ymin-=pad;
  const x=value=>left+(value-xmin)/(xmax-xmin)*(right-left),y=value=>bottom-(value-ymin)/(ymax-ymin)*(bottom-top);
  const yIntervals=compact?3:5;for(let i=0;i<=yIntervals;i++){const value=ymin+(ymax-ymin)*i/yIntervals,py=y(value);plot.append(svg('line',{x1:left,x2:right,y1:py,y2:py,class:'ee-grid'}),svg('text',{x:left-10,y:py+4,'text-anchor':'end'},tick(value)));}
  const rpms=[...new Set(points.map(point=>point.rpm))].sort((a,b)=>a-b),tickCount=Math.min(rpms.length,compact?4:8),ticks=tickCount<2?rpms:[...new Set(Array.from({length:tickCount},(_,i)=>rpms[Math.round(i*(rpms.length-1)/(tickCount-1))]))];
  ticks.forEach(value=>plot.append(svg('line',{x1:x(value),x2:x(value),y1:bottom,y2:bottom+7,class:'ee-axis'}),svg('text',{x:x(value),y:bottom+27,'text-anchor':'middle'},num.format(value))));
  const axisY=(top+bottom)/2,axisX=compact?13:18;plot.append(svg('line',{x1:left,x2:right,y1:bottom,y2:bottom,class:'ee-axis'}),svg('line',{x1:left,x2:left,y1:top,y2:bottom,class:'ee-axis'}),svg('text',{x:(left+right)/2,y:height-15,'text-anchor':'middle'},'Engine speed · RPM'),svg('text',{x:axisX,y:axisY,transform:`rotate(-90 ${axisX} ${axisY})`,'text-anchor':'middle'},`${info.label} · ${info.unit}`));
  const notices=[];
  items.forEach((item,i)=>{
   const ordered=[...(item.points||[])].filter(point=>finite(point.rpm)).sort((a,b)=>a.rpm-b.rpm),repeated=new Set(ordered.map(point=>point.rpm)).size!==ordered.length;
   const valid=ordered.filter(point=>finite(point[metric]));if(!valid.length)notices.push(`${item.label||item.id}: metric unavailable`);
   if(repeated)notices.push(`${item.label||item.id}: repeated RPM outputs shown as scatter; no connecting line`);
   if(!repeated){let segment=[];const flush=()=>{if(segment.length>1)plot.append(svg('polyline',{points:segment.map(point=>`${x(point.rpm)},${y(point[metric])}`).join(' '),class:`ee-curve ee-curve-${i}`}));segment=[];};ordered.forEach(point=>{if(finite(point[metric]))segment.push(point);else flush();});flush();}
   valid.forEach(point=>{const px=x(point.rpm),py=y(point[metric]),attrs={class:'ee-point'};let dot;if(i===1)dot=svg('rect',{...attrs,x:px-4,y:py-4,width:8,height:8});else if(i===2)dot=svg('path',{...attrs,d:`M ${px} ${py-5} L ${px+5} ${py+4} L ${px-5} ${py+4} Z`});else dot=svg('circle',{...attrs,cx:px,cy:py,r:4});dot.append(svg('title',{},`${comparisonLabel(item)}: ${exact(point.rpm)} RPM · ${exact(point[metric])} ${info.unit}`));plot.append(dot);});
  });
  get('compare-note').textContent=`${info.label} (${info.unit}) · ${points.length} available samples across ${items.length} selected cases. ${notices.join(' · ')}`;
 }
 function chooseFamily(id){focus=id;get('focus').value=id;fields.family.value=id;applyFilters();drawAtlas();renderFamily();}
 function renderFamily(){const box=get('family-detail');box.replaceChildren();if(!focus){box.append(el('p',`Explore ${data.families.length} recorded families and catalogue groups. The overview collapses membership-only subfamilies; choose a family or show all to inspect them.`));return;}const family=familyMap.get(focus),copy=el('div');copy.append(el('h3',family.label),el('p',family.description||'No family description recorded.'),el('p',`${family.origin||'Unknown origin'} · ${num.format(familyMembers(focus).length)} case records including membership subgroups.`));box.append(copy,button('Explore these cases ↓',()=>{document.getElementById('engine-catalogue').scrollIntoView({behavior:'auto'});fields.query.focus({preventScroll:true});}));}
 function drawAtlas(){
  const chart=get('atlas'),defs=svg('defs'),marker=svg('marker',{id:'ee-arrow',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:5,markerHeight:5,orient:'auto-start-reverse'});marker.append(svg('path',{d:'M 0 0 L 10 5 L 0 10',fill:'currentColor'}));defs.append(marker);chart.replaceChildren(svg('title',{id:'ee-atlas-title'},'Recorded engine families and catalogue groups'),svg('desc',{id:'ee-atlas-desc'},'Select a family to inspect its members. Solid arrows mean recorded derivation; dotted lines mean shared traits; dashed lines mean grouping. Separate roots do not imply ancestry.'),defs);
  let visible=data.families;
  if(focus){const ids=new Set([focus]);familyEdges.forEach(edge=>{if(edge.from===focus||edge.to===focus){ids.add(edge.from);ids.add(edge.to);}});visible=visible.filter(family=>ids.has(family.id));}
  else if(!showAll){const onlyMembership=new Set(data.families.filter(family=>{const incoming=familyEdges.filter(edge=>edge.to===family.id);return incoming.length&&incoming.every(edge=>edge.kind==='membership');}).map(family=>family.id));visible=visible.filter(family=>!onlyMembership.has(family.id));}
  const ids=new Set(visible.map(family=>family.id)),links=familyEdges.filter(edge=>ids.has(edge.from)&&ids.has(edge.to)),levels=new Map(visible.map(family=>[family.id,0]));
  // Directed source relationships set display rank; line styles retain ancestry versus contribution meaning.
  const structural=links,pending=new Map(visible.map(family=>[family.id,structural.filter(edge=>edge.to===family.id).length])),queue=visible.filter(family=>!pending.get(family.id)).map(family=>family.id).sort();
  while(queue.length){const id=queue.shift();for(const edge of structural.filter(edge=>edge.from===id)){levels.set(edge.to,Math.max(levels.get(edge.to),levels.get(id)+1));pending.set(edge.to,pending.get(edge.to)-1);if(!pending.get(edge.to)){queue.push(edge.to);queue.sort();}}}
  // Place disconnected histories in separate bands. Alphabetical global columns would cross unrelated labels.
  const adjacency=new Map(visible.map(f=>[f.id,new Set()]));links.forEach(e=>{adjacency.get(e.from).add(e.to);adjacency.get(e.to).add(e.from);});
  const unseen=new Set(ids),components=[];while(unseen.size){const component=[],todo=[unseen.values().next().value];while(todo.length){const id=todo.pop();if(!unseen.has(id))continue;unseen.delete(id);component.push(familyMap.get(id));for(const next of adjacency.get(id))if(unseen.has(next))todo.push(next);}components.push(component);}
  components.sort((a,b)=>b.length-a.length||a[0].label.localeCompare(b[0].label));
  const positions=new Map();let bandTop=0,maxRank=0;
  for(const component of components.filter(c=>c.length>1)){
   const columns=new Map();component.forEach(f=>{const rank=levels.get(f.id);maxRank=Math.max(maxRank,rank);if(!columns.has(rank))columns.set(rank,[]);columns.get(rank).push(f);});
   let rows=0;for(const [rank,items] of [...columns.entries()].sort((a,b)=>a[0]-b[0])){items.sort((a,b)=>{const bary=f=>{const parents=links.filter(e=>e.to===f.id).map(e=>positions.get(e.from)?.y).filter(Number.isFinite);return parents.length?parents.reduce((s,y)=>s+y,0)/parents.length:0;};return bary(a)-bary(b)||a.label.localeCompare(b.label);});rows=Math.max(rows,items.length);items.forEach((f,i)=>positions.set(f.id,{x:45+rank*310,y:bandTop+65+i*108}));}bandTop+=Math.max(rows*108+55,210);
  }
  const singletons=components.filter(c=>c.length===1).map(c=>c[0]);singletons.forEach((f,i)=>positions.set(f.id,{x:45+(i%3)*310,y:bandTop+65+Math.floor(i/3)*120}));
  const height=Math.max(280,bandTop+Math.ceil(singletons.length/3)*120+65),width=Math.max(1000,(maxRank+1)*310+80);
  atlasSize={width,height};chart.setAttribute('viewBox',`0 0 ${width} ${height}`);resizeAtlas();
  links.forEach(edge=>{const a=positions.get(edge.from),b=positions.get(edge.to),path=svg('path',{d:`M ${a.x+255} ${a.y+10} C ${a.x+285} ${a.y+10},${b.x-35} ${b.y},${b.x-7} ${b.y}`,class:`ee-tree-edge ${['trait','family','membership'].includes(edge.kind)?edge.kind:'derivation'}`});if(edge.kind==='derivation')path.setAttribute('marker-end','url(#ee-arrow)');path.append(svg('title',{},`${familyMap.get(edge.from).label} → ${familyMap.get(edge.to).label}: ${edge.kind}${edge.label?` · ${edge.label}`:''}`));chart.append(path);});
  visible.forEach(family=>{const pos=positions.get(family.id),group=svg('g',{transform:`translate(${pos.x} ${pos.y})`,class:'ee-family-node',role:'button',tabindex:0,'aria-label':`${family.label}, ${familyMembers(family.id).length} case records. Select family.`,'aria-pressed':String(focus===family.id)});group.append(svg('circle',{r:5}),svg('line',{x1:0,x2:250,y1:50,y2:50}));
   const words=family.label.split(/\s+/),lines=[''];for(const word of words){if((lines.at(-1)+' '+word).length>30&&lines.length<2)lines.push(word);else lines[lines.length-1]+=(lines.at(-1)?' ':'')+word;}
   const label=svg('text',{x:16,y:-5,class:'ee-node-name'});lines.forEach((line,i)=>label.append(svg('tspan',{x:16,dy:i?18:0},line.length>31?line.slice(0,29)+'…':line)));group.append(svg('title',{},family.label),label,svg('text',{x:16,y:lines.length>1?33:20,class:'ee-node-meta'},`${family.origin||'Unknown'} / ${num.format(familyMembers(family.id).length)} records`));if(!links.some(edge=>edge.to===family.id))group.append(svg('text',{x:0,y:-32,class:'ee-tree-root'},'SEPARATE ROOT / NO INCOMING LINK IN VIEW'));
   group.addEventListener('click',()=>chooseFamily(family.id));group.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();chooseFamily(family.id);}});chart.append(group);
  });
  get('atlas-caption').textContent=`Showing ${visible.length} of ${data.families.length} recorded families / groups${focus?' · focused neighbourhood':showAll?' · all subfamilies':' · membership subfamilies collapsed'}. Roots and diagram placement do not establish a common ancestor. Family grouping is not genetic parentage. Scroll to explore; the selector offers equivalent navigation.`;
 }
 function resizeAtlas(){const chart=get('atlas');chart.style.width=`${atlasSize.width*zoom}px`;chart.style.height=`${atlasSize.height*zoom}px`;get('zoom-label').textContent=`${Math.round(zoom*100)}%`;}
 function renderSources(){
  const coverage=get('coverage');coverage.replaceChildren();for(const [label,notes] of [['Coverage notes',data.coverage?.notes],['Excluded or unavailable',data.coverage?.excluded]])if(notes?.length){coverage.append(el('h3',label));const ul=el('ul');notes.forEach(note=>ul.append(el('li',note)));coverage.append(ul);}
  const sources=get('sources');sources.replaceChildren(el('h3','Public source descriptions'));data.sources.forEach(source=>{const article=el('div',undefined,'ee-source');article.append(el('h4',source.label),el('p',`${source.origin||'Unknown origin'}${source.description?` · ${source.description}`:''}`));sources.append(article);});
 }
 async function initialize(){
  get('retry').hidden=true;get('state').textContent='Loading the public catalogue…';
  try{const response=await fetch('/assets/data/engine-explorer/catalogue.json',{credentials:'same-origin'});if(!response.ok)throw new Error('Catalogue unavailable');const incoming=await response.json();if(!Array.isArray(incoming.cases)||!Array.isArray(incoming.families))throw new Error('Invalid catalogue');data={...incoming,sources:incoming.sources||[]};familyMap=new Map(data.families.map(item=>[item.id,item]));caseMap=new Map(data.cases.map(item=>[item.id,item]));edges=Array.isArray(data.edges)?[...data.edges]:[];
   data.families.forEach(family=>(family.parentIds||[]).forEach(parent=>{if(familyMap.has(parent)&&!edges.some(edge=>edge.from===parent&&edge.to===family.id))edges.push({from:parent,to:family.id,kind:'derivation',label:'Recorded parent relationship'});}));familyEdges=edges.filter(edge=>familyMap.has(edge.from)&&familyMap.has(edge.to));
   for(const name of ['origin','solver','status','kind'])[...new Set(data.cases.map(item=>item[name]).filter(Boolean))].sort().forEach(value=>option(fields[name],value,value));data.families.slice().sort((a,b)=>a.label.localeCompare(b.label)).forEach(family=>{option(fields.family,family.id,family.label);option(get('focus'),family.id,family.label);});
   applyFilters();drawAtlas();renderFamily();renderSources();renderComparison();const query=new URL(location.href).searchParams.get('case'),initial=caseMap.has(query)?query:caseMap.has(data.featuredCaseId)?data.featuredCaseId:null;if(initial){comparison=[initial];selectCase(initial);renderComparison();}
   get('state').textContent=`Public snapshot ${data.snapshotDate||'date unavailable'} · ${num.format(data.cases.length)} catalogue records · ${num.format(data.families.length)} families / groups. Records include source occurrences and do not equal execution totals. Source coverage is documented below.`;
  }catch{get('state').textContent='The catalogue could not be loaded. Retry, or use the public data downloads below. No empty result is being presented as complete history.';get('retry').hidden=false;}
 }
 form.addEventListener('submit',event=>event.preventDefault());form.addEventListener('input',()=>{if(data)applyFilters();});form.addEventListener('change',event=>{if(!data||event.target===fields.query)return;if(event.target===fields.family){focus=fields.family.value;get('focus').value=focus;drawAtlas();renderFamily();}applyFilters();});form.addEventListener('reset',event=>{event.preventDefault();for(const control of form.querySelectorAll('input,select'))control.value='';if(data){focus='';get('focus').value='';applyFilters();drawAtlas();renderFamily();}});
 get('prev').addEventListener('click',()=>{if(page>0){page--;renderTable();}});get('next').addEventListener('click',()=>{if((page+1)*pageSize<matches.length){page++;renderTable();}});get('focus').addEventListener('change',()=>{if(data)chooseFamily(get('focus').value);});get('expand').addEventListener('click',()=>{if(!data)return;showAll=!showAll;focus='';get('focus').value='';get('expand').setAttribute('aria-pressed',String(showAll));get('expand').textContent=showAll?'Collapse membership subfamilies':'Show all subfamilies';drawAtlas();renderFamily();});
 get('zoom-in').addEventListener('click',()=>{zoom=Math.min(2,zoom+.2);resizeAtlas();});get('zoom-out').addEventListener('click',()=>{zoom=Math.max(.6,zoom-.2);resizeAtlas();});get('fit').addEventListener('click',()=>{zoom=1;resizeAtlas();get('atlas').parentElement.scrollTo({left:0,top:0,behavior:'auto'});});get('metric').addEventListener('change',()=>{if(data)renderComparison();});get('clear').addEventListener('click',()=>{if(data){comparison=[];renderComparison();renderTable();if(selected)selectCase(selected);}});get('retry').addEventListener('click',initialize);
 let previousPlotWidth=0;if(typeof ResizeObserver!=='undefined'){new ResizeObserver(entries=>{const width=Math.round(entries[0]?.contentRect.width||0);if(width&&width!==previousPlotWidth){previousPlotWidth=width;if(data)renderComparison();}}).observe(get('plot'));}else if(typeof window!=='undefined'){window.addEventListener('resize',()=>{if(data)renderComparison();});}initialize();
}
