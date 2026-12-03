import {agents} from '../public/intelligence-roles.js';

const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={'completed':'Completed','in-progress':'In progress','planned':'Planned'};
const activityAgents=[...agents,{id:'claude',name:'Claude Code'}];
const agentName=id=>activityAgents.find(agent=>agent.id===id)?.name??id;
const related={
 "c01-b1-12500-reviewed-20261202":[["evolution-of-an-engine","Read the engineering chapter"]],
 "c01-b1-13000-reviewed-20261203":[["evolution-of-an-engine","Read the engineering chapter"]],
 "c01-b2-counterevidence-20261203":[["evolution-of-an-engine","Read the engineering chapter"]],
 "c01-b3-reviewed-20261203":[["evolution-of-an-engine","Read the engineering chapter"]],
 "c03-cfd-v030-capability-20261130":[["the-wahoo-digital-twin","Read the engineering chapter"]],
 "c02-installed-capability-review-20261203":[["engineering-our-own-intelligence","Read the engineering chapter"]],
 'pipe104-12500-review-20261202':[['37-hp-in-simulation','Read the next modeled milestone']],
 'r20-pipe104-review-20261130':[['beyond-28-hp','Read Beyond 28 HP']],
 'r20-diagnostic-review-20261129':[['beyond-port-timing','Read the qualified R20 development story']],
 'cleo-evo-algorithm-20261126':[['engineering-evolution','Read the engineering story']],
 'cleo-evo-g1-20261128':[['engineering-evolution','Read the engineering story']],
 'cleo-evo-g2-g3-20261128':[['engineering-evolution','Read the engineering story']],
 'cleo-2tlab-v070-20261128':[['building-wahoo-2t-lab','Read the engineering story']],
 'cleo-cfd-v010-20261129':[['inside-wahoo-cfd','Read the engineering story']],
 'cleo-evo-x1-20261129':[['engineering-evolution','Read the engineering story']],

 'a47-a56-a52-initial-17nov':[['inside-a-digital-two-stroke-engine','Read the engineering chapter']],
 'a47-a56-leo-01':[['when-engineering-starts-learning','Read the engineering chapter']],
 'a47-a56-leo-02':[['when-engineering-starts-learning','Read the engineering chapter']],
 'a47-a56-leo-03':[['when-engineering-starts-learning','Read the engineering chapter']],
 'a47-a56-leo-04':[['when-engineering-starts-learning','Read the engineering chapter']],
 'a47-a56-leo-05':[['building-our-own-physics','Read the engineering chapter']],
 'a47-a56-leo-06':[['building-our-own-physics','Read the engineering chapter']],
 'a47-a56-leo-08':[['inside-a-digital-two-stroke-engine','Read the engineering chapter']],
 'a47-a56-leo-09':[['inside-a-digital-two-stroke-engine','Read the engineering chapter']],
 'a47-a56-leo-10':[['inside-a-digital-two-stroke-engine','Read the engineering chapter']],
 'a47-a56-leo-11':[['from-simulation-to-engine-discovery','Read the engineering chapter']],
 'a47-a56-leo-12':[['from-simulation-to-engine-discovery','Read the engineering chapter']],
 'a47-a56-leo-13':[['from-simulation-to-engine-discovery','Read the engineering chapter']],
 'a45-crankcase-rotating-reconciliation':[['designing-the-crankcase-around-the-engine','Read the crankcase engineering story']],
 'a43-cnc-transfer-host-development':[['inside-wahoo-cnc-engine-development','Read the CNC construction study']],
 'h1a-native-surface-development':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-c01-first-comparison-selection':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-comparison-preparation':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-future-hulls-intake-c-scope':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-fixed-one-second-complete':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-four-rank-endpoint-verified':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-fixed-load-comparison':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-comparison-qualification':[['h0-h1a-comparison','Read the controlled hull comparison']],
 'h1a-first-dynamic-release-preparation':[['h0-h1a-comparison','Read the controlled hull comparison']],

 'a35-first-wahoo-specific-engine-run':[['first-wahoo-specific-engine-simulation','Read the first Wahoo-specific engine calculation']],
 'a33-first-commercial-reference-run':[['our-first-engine-simulation','Read the first commercial reference calculation']],
 'surface-microtexture-research-question':[['could-texture-change-the-flow','Explore the surface research question']],
 'fuel002-derived-opening':[['a-way-out-for-the-fuel-module','Read the fuel-service follow-up']],
 'fuel002-continuous-body-path':[['a-way-out-for-the-fuel-module','Read the fuel-service follow-up']],
 'fuel002-real-coupling-gap':[['a-way-out-for-the-fuel-module','Read the fuel-service follow-up']],
 'fuel002-safety-manufacturing-boundaries':[['a-way-out-for-the-fuel-module','Read the fuel-service follow-up']],
 'fuel002-next-coupling-isolation':[['a-way-out-for-the-fuel-module','Read the fuel-service follow-up']],

 'modular-fuel-01':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-02':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-03':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-04':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-05':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-06':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-07':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-08':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-09':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-10':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],
 'modular-fuel-11':[['one-jetboard-different-fuel-capacities','Read the modular fuel study']],

 'h103-inner-hull-water-service':[['making-room-for-the-systems-inside','Explore the H1-03 interior study']],
 'h102-open-compartment-water-management':[['water-will-get-in','Read the water-management study']],
 'h0-150ms-angular-braking':[['h0-first-100-milliseconds','The accepted 150 ms update']],
 'hull-controlled-design-questions':[['h0-first-100-milliseconds','How the evidence shapes the next questions']],
 'h0-first-100ms-dynamic-response':[['h0-first-100-milliseconds','Inside the first 100 milliseconds']],
 'intake-placement-visual-study':[['intake-placement-study','Explore the intake placement study']],
 'h0-startup-state-correction':[['hull-startup-state-correction','Read the investigation']],
 'h0-controlled-outlet-comparison':[['constant-speed-hull-study','The controlled outlet comparison']],
 'a29-cooling-simulation-preparation':[['designing-cnc-cylinder-cooling','Cooling construction study'],['toward-generative-engine-design','Simulation preparation']],
 'm03-supplier-correspondence':[['engineering-supplier-supported-details','Supplier-supported details']],
 'm02-supplier-digital-engineering':[['engineering-supplier-supported-details','Supplier-supported details']],
 'm01-measurement-preparation':[['engineering-supplier-supported-details','Measurement and supplier evidence']]
};
const relatedLinks=id=>(related[id]||[]).map(([slug,label])=>`<a class="text-link" href="/journal/${slug}/">${label} ↗</a>`).join(' · ');
const dateLabel=date=>/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(`${date}T00:00:00Z`))?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`)):date;

/** Render only records already selected for public release by the caller. */
export function intelligenceWorkBody(records=[]){
 const ordered=[...records].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const presentAgents=activityAgents.filter(agent=>ordered.some(record=>record.agents.includes(agent.id)));
 return `<div class="wi-work-page wrap" data-work-page>
 <nav class="wi-work-breadcrumb" aria-label="Breadcrumb"><a href="/intelligence/">Wahoo Intelligence</a><span aria-hidden="true">/</span><span aria-current="page">Work record</span></nav>
 <header class="wi-work-heading"><p class="eyebrow">WAHOO INTELLIGENCE / ACTIVITY LOG</p><h1>The work,<br><em>recorded.</em></h1><p class="wi-work-lead">Reviewed updates from Wahoo’s AI team. Each entry keeps its date and evidence status.</p><p class="wi-work-context">A curated public record, updated after review. These entries describe recorded work and plans, not live agent activity.</p></header>
 <dl class="wi-work-counts" aria-label="Public record totals"><div><dt>Total entries</dt><dd>${ordered.length}</dd></div>${Object.entries(labels).map(([status,label])=>`<div><dt>${label}</dt><dd>${ordered.filter(record=>record.status===status).length}</dd></div>`).join('')}</dl>
 <section class="wi-work-records" aria-labelledby="wi-work-list-heading"><div class="wi-work-list-heading"><h2 id="wi-work-list-heading">The activity record</h2><p>Latest first</p></div>
 <form class="wi-work-filters" data-work-filters hidden role="search" aria-label="Filter activity entries"><label for="wi-work-search">Search the record<input id="wi-work-search" name="search" type="search" placeholder="Search titles, summaries or evidence" autocomplete="off" data-work-search></label><label for="wi-work-status">Status<select id="wi-work-status" name="status" data-work-status><option value="">All statuses</option>${Object.entries(labels).map(([status,label])=>`<option value="${status}">${label}</option>`).join('')}</select></label><label for="wi-work-agent">Agent<select id="wi-work-agent" name="agent" data-work-agent><option value="">All agents</option>${presentAgents.map(agent=>`<option value="${escape(agent.id)}">${escape(agent.name)}</option>`).join('')}</select></label><button type="reset">Clear filters</button></form>
 <p class="wi-work-results" data-work-results role="status" aria-live="polite" aria-atomic="true">${ordered.length} ${ordered.length===1?'entry':'entries'} in the public record.</p>
 <div class="wi-work-list" id="wi-work-list">${ordered.map((record,index)=>`<article class="wi-work-row" data-work-entry data-status="${escape(record.status)}" data-agents="${escape(record.agents.join(' '))}" tabindex="-1" aria-labelledby="wi-work-title-${index}"><div class="wi-work-meta"><time datetime="${escape(record.date)}">${escape(dateLabel(record.date))}</time><span class="wi-work-status">${escape(labels[record.status]??record.status)}</span></div><div class="wi-work-copy"><h3 id="wi-work-title-${index}">${escape(record.title)}</h3><p>${escape(record.summary)}</p>${related[record.id]?`<p>${relatedLinks(record.id)}</p>`:''}<p class="wi-work-evidence"><strong>Evidence status</strong> ${escape(record.evidence)}</p></div><p class="wi-work-agents"><span>Agents</span>${record.agents.map(id=>escape(agentName(id))).join(' · ')}</p></article>`).join('')}</div>
 <p class="wi-work-empty" data-work-empty ${ordered.length?'hidden':''}>${ordered.length?'No entries match these filters. Try another search or clear the filters.':'No public entries have been recorded yet.'}</p>
 <button class="wi-work-more" type="button" data-work-more aria-controls="wi-work-list" hidden>Load more entries</button>
 </section><p class="wi-work-footnote">Dates, task status and evidence status belong to each entry. A completed task does not by itself mean a design has been physically validated.</p></div>`;
}
