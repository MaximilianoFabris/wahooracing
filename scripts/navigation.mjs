// Shared records have one source, with a reading route inside their parent section.
export const headerNavigation = [
  ['/explore/', 'The Board'],
  ['/systems/', 'Engineering'],
  ['/intelligence/', 'Intelligence'],
  ['/simulator/', 'Simulator'],
  ['/journal/', 'Journal'],
  ['/history/', 'Our Story'],
  ['/investors/', 'Invest in Wahoo'],
];
export const sections = [
  ['/explore/', 'The board', 'See the current hull and earlier concept.'],
  ['/systems/', 'Systems', 'Which part of the board?'],
  ['/journal/', 'Journal', 'What did we investigate?'],
  ['/history/', 'History', 'How did we get here?'],
  ['/roadmap/', 'Roadmap', 'What comes next?'],
  ['/investors/', 'Invest in Wahoo', 'Help fund the next prototype.'],
  ['/back/', 'Back Wahoo', 'Start a conversation with the team.'],
];
export const readingGroups = [
  ['Geometry & reference', ['reference-system', 'surface-investigation', 'reading-the-hull-surface', 'arc-length-analysis', 'geometry-conversion-validation', 'tail-section-investigation', 'hull-feature-review', 'could-texture-change-the-flow', 'hull-from-sculpt-to-surfaces']],
  ['Balance & construction', ['mass-and-centre-of-gravity', 'level-attitude-displacement', 'dry-board-flotation-and-trim', 'fuel-tank-balance', 'hull-materials-and-construction']],
  ['Flow simulation', ['h0-h1a-comparison', 'first-corrected-cfd-run', '20kmh-completed-analysis', 'cfd002-moving-hull-methodology', 'cfd002-first-motion-reversals', 'cfd002-return-motion', 'cfd002-completed-interval', 'cfd002-extension-complete', 'cfd003-speed-ramp', 'cfd003-motion-envelope', 'constant-speed-hull-study', 'hull-startup-state-correction', 'h0-first-100-milliseconds','inside-wahoo-cfd']],
  ['Engine & integration', ['following-the-exhaust-pulse','testing-the-heat-loss-explanation','when-does-the-exhaust-pulse-arrive','when-engineering-starts-learning','building-our-own-physics','inside-a-digital-two-stroke-engine','from-simulation-to-engine-discovery','more-power-at-the-same-rpm','inside-the-pulse','engineering-evolution','building-wahoo-2t-lab','beyond-port-timing','beyond-28-hp','37-hp-in-simulation','evolution-of-an-engine','engineering-our-own-intelligence','the-wahoo-digital-twin', 'designing-the-crankcase-around-the-engine', 'inside-wahoo-cnc-engine-development', 'our-first-engine-simulation', 'first-wahoo-specific-engine-simulation', 'engine-as-a-system', 'engine-component-baseline', 'engine-motion-and-ports', 'engine-first-moving-model', 'piston-confirmed-crown', 'engine-simulation-digital-twin', 'simulator-state-and-flow', 'simulator-acoustic-benchmarks', 'simulator-evidence-and-next-gates', 'rhino-motion-correspondence', 'synthetic-port-timing', 'g001-generated-port-layouts', 'g001-synthetic-flow-comparison', 'g001c1-dynamic-cylinder', 'heat-enabled-digital-cylinder', 'from-41-designs-to-eight', 'eight-designs-in-a-responding-cylinder', 'from-simulation-to-3d-cylinder', 'inside-wahoo-digital-engine-assembly', 'designing-details-crankcase', 'engineering-supplier-supported-details', 'designing-cnc-cylinder-cooling', 'toward-generative-engine-design', 'engine-exhaust-layout-direction', 'engine-service-access-layout', 'efi-starting-shortlist', 'exhaust-water-jacket-baseline', 'exhaust-internal-stinger-variant', 'engine-integrated-systems', 'intake-placement-study', 'water-will-get-in', 'making-room-for-the-systems-inside', 'one-jetboard-different-fuel-capacities', 'a-way-out-for-the-fuel-module', 'nozzle-area-study', 'battery-and-starting']],
  ['Electronics & control', ['electronics-control-architecture', 'electronics-engine-management', 'electronics-vehicle-control', 'electronics-electrical-integration', 'electronics-validation']],
  ['Origins & development brief', ['early-design-archive', 'rider-interface-archive', 'throttle-control-concept', 'from-brief-to-test']],
];
export const descriptiveTitles = {
  'surface-investigation': 'Hull cross-sections: the initial surface study',
  'reading-the-hull-surface': 'Hull curvature: the expanded surface analysis',
};
export const groupId = i => `reading-${i + 1}`;
export function sectionFor(url) { return sections.find(([root]) => url.startsWith(root)); }
export function readingSequence(updates) {
  return readingGroups.flatMap(([, slugs]) => slugs.map(slug => updates.find(u => u.slug === slug)).filter(Boolean));
}
export function withoutSectionLinks(html) {
  return html.replace(/<a\b[^>]*href="\/(?:journal|systems|history|explore|roadmap|investors|back)\/[^\"]*"[^>]*>[\s\S]*?<\/a>/g, '');
}
