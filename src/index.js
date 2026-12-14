// Zero-dependency Queensland RTA Form 14a Exit Inspection Checklist,
// Fair Wear & Tear Classifier, Bond Deduction Risk Model, and Quote Red-Flag Auditor.
// Pure deterministic ESM, zero network calls.

export const STUDY_BENCHMARKS_2026 = Object.freeze({
  checkedDate: '2026-12-14',
  readableSites: 72,
  candidatesChecked: 77,
  publishesFullBondPricingPct: 46,
  noFullBondPricePct: 54,
  quoteOnlyPct: 49,
  teaserPricingOnlyPct: 6,
  disclosesGstPct: 17,
  omitsGstPct: 83,
  disclosesExcludedAddonsPct: 42,
  claimsBondGuaranteePct: 65,
  guaranteeClaimersWithoutWindowPct: 32,
  citesReiqOrRtaPct: 33,
  citesForm14aExplicitPct: 6,
  publishesAbnPct: 14,
  explicitPublicLiabilityPct: 19,
  sourceUrl: 'https://bondcleanbrisbane.com/brisbane-bond-cleaning-transparency-study-2026/',
});

export const FORM14A_CHECKLIST = Object.freeze([
  {
    id: 'kitchen',
    title: 'Kitchen, Oven & Rangehood',
    weight: 'critical',
    items: [
      { id: 'k1', critical: true, text: 'Degrease internal oven cavity, door glass (between panels where accessible), trays, and wire racks' },
      { id: 'k2', critical: true, text: 'Soak and clean stovetop burners, hotplates, drip trays, control knobs, and splashback grout' },
      { id: 'k3', critical: true, text: 'Wash removable rangehood mesh filters and degrease canopy hood inside and out' },
      { id: 'k4', critical: false, text: 'Wipe inside and outside all cupboards, pantry shelves, drawers, kickboards, and tops of overhead cabinetry' },
      { id: 'k5', critical: false, text: 'Descale sink, taps, plug hole, and polish stainless steel drainers without scratching' },
      { id: 'k6', critical: true, text: 'Clean dishwasher filter trap, door seal, detergent dispenser, and outer fascia' },
      { id: 'k7', critical: false, text: 'Sanitise benchtops, microwave cavity (if built-in), and wipe power points and light switches' },
      { id: 'k8', critical: false, text: 'Sweep, vacuum edges, and damp mop kitchen floors including fridge alcove' },
    ],
  },
  {
    id: 'bathrooms',
    title: 'Bathrooms, Ensuites & Toilets',
    weight: 'critical',
    items: [
      { id: 'b1', critical: true, text: 'Remove soap scum and hard-water scale from shower screens, glass frames, and chrome fittings' },
      { id: 'b2', critical: true, text: 'Scrub shower tiles, grout lines, soap recess, floor waste grate, and bathtub enamel' },
      { id: 'b3', critical: true, text: 'Clean and sanitise toilet bowl, under rim, cistern, hinges, seat, and rear S-bend pipework' },
      { id: 'b4', critical: false, text: 'Polish mirrors streak-free and wipe vanity basin, tapware, cupboards, and drawers inside and out' },
      { id: 'b5', critical: true, text: 'Remove dust and lint from ceiling exhaust fans, heat lamps, and towel rails' },
      { id: 'b6', critical: false, text: 'Wipe bathroom skirting boards, door frames, and mop tiled floors cleanly' },
    ],
  },
  {
    id: 'bedrooms',
    title: 'Bedrooms, Wardrobes & Living Areas',
    weight: 'high',
    items: [
      { id: 'r1', critical: true, text: 'Dust and wipe ceiling fan blades, light fittings, curtain rods, and air-conditioner filters and louvers' },
      { id: 'r2', critical: false, text: 'Wipe built-in wardrobe shelves, hanging rails, drawers, doors, and polish mirrored wardrobe sliders' },
      { id: 'r3', critical: true, text: 'Vacuum wardrobe sliding door tracks and remove hair or grit' },
      { id: 'r4', critical: false, text: 'Spot clean finger marks around door handles, light switches, power points, and hallway walls' },
      { id: 'r5', critical: false, text: 'Wipe down all skirting boards, architraves, doors, and top door ledges' },
      { id: 'r6', critical: false, text: 'Vacuum carpets thoroughly along skirting edges; damp mop timber, vinyl, or tiled floors' },
    ],
  },
  {
    id: 'windows',
    title: 'Windows, Tracks, Flyscreens & Blinds',
    weight: 'high',
    items: [
      { id: 'w1', critical: false, text: 'Clean all accessible interior window glass and sliding glass patio doors streak-free' },
      { id: 'w2', critical: true, text: 'Brush and vacuum window sills, sliding runners, and drainage weep holes' },
      { id: 'w3', critical: false, text: 'Dust or wash flyscreens and security mesh frames where removable safely' },
      { id: 'w4', critical: true, text: 'Dust and wipe Venetian, vertical, or roller blinds and clean pull cords' },
      { id: 'w5', critical: false, text: 'Clean balcony glass balustrades inside and accessible outside panels' },
    ],
  },
  {
    id: 'laundry',
    title: 'Laundry & Storage Cupboards',
    weight: 'standard',
    items: [
      { id: 'l1', critical: false, text: 'Scrub laundry trough, taps, underside of tub, and splashback tiles' },
      { id: 'l2', critical: true, text: 'Clean clothes dryer lint filter and wipe wall-mounted dryer casing (if property-supplied)' },
      { id: 'l3', critical: false, text: 'Wipe linen press shelves, broom cupboard, and water-pipe connections behind washer space' },
      { id: 'l4', critical: false, text: 'Remove cobwebs, wipe exhaust vent, and mop laundry floor including corners' },
    ],
  },
  {
    id: 'outdoor',
    title: 'Garage, Patio, Balcony & Entry',
    weight: 'standard',
    items: [
      { id: 'o1', critical: false, text: 'Sweep garage floor, clear cobwebs from rafters and roller door tracks, and degrease fresh oil drips' },
      { id: 'o2', critical: false, text: 'Sweep and mop covered patio, deck, verandah, or apartment balcony tiles' },
      { id: 'o3', critical: false, text: 'Clean front entry door, letterbox interior, intercom panel, and exterior light covers' },
      { id: 'o4', critical: false, text: 'Empty wheelie bins and remove all personal rubbish before final walkthrough' },
    ],
  },
  {
    id: 'special',
    title: 'Lease-Specific Receipts (Carpets & Pets)',
    weight: 'critical',
    items: [
      { id: 's1', critical: true, text: 'Hot-water carpet steam cleaning completed and tax invoice saved for property manager' },
      { id: 's2', critical: true, text: 'Licensed end-of-lease flea and pest control completed (mandatory if pets were approved)' },
      { id: 's3', critical: false, text: 'BBQ plates, hood, and drip tray degreased (if furnished property or supplied BBQ)' },
      { id: 's4', critical: true, text: 'Walk-through timestamped photos taken room-by-room matching your original Form 14a' },
    ],
  },
]);

export function getAllChecklistItems() {
  return FORM14A_CHECKLIST.flatMap((sec) =>
    sec.items.map((item) => ({ ...item, sectionId: sec.id, sectionTitle: sec.title }))
  );
}

export function scoreForm14aChecklist(completedIds = []) {
  const doneSet = new Set((Array.isArray(completedIds) ? completedIds : []).map((x) => String(x).toLowerCase()));
  const allItems = getAllChecklistItems();
  const totalItems = allItems.length;
  const completedItems = allItems.filter((item) => doneSet.has(item.id));
  const missingCritical = allItems.filter((item) => item.critical && !doneSet.has(item.id));
  const completionPct = Math.round((completedItems.length / totalItems) * 100);

  const sections = FORM14A_CHECKLIST.map((sec) => {
    const done = sec.items.filter((i) => doneSet.has(i.id)).length;
    return {
      id: sec.id,
      title: sec.title,
      completed: done,
      total: sec.items.length,
      pct: Math.round((done / sec.items.length) * 100),
    };
  });

  let readiness = 'Not Ready for Handover';
  if (completionPct === 100) readiness = 'Inspection Ready (100% Complete)';
  else if (completionPct >= 85 && missingCritical.length <= 1) readiness = 'Near Ready (Verify Final Critical Items)';
  else if (completionPct >= 60) readiness = 'In Progress (High-Risk Items Remaining)';

  return {
    totalItems,
    completedCount: completedItems.length,
    remainingCount: totalItems - completedItems.length,
    completionPct,
    readiness,
    missingCriticalCount: missingCritical.length,
    missingCritical: missingCritical.map((m) => ({ id: m.id, section: m.sectionTitle, text: m.text })),
    sections,
  };
}

const FAIR_WEAR_RULES = [
  {
    classification: 'fair-wear-and-tear',
    label: 'Likely Fair Wear and Tear (Landlord Responsibility)',
    pattern: /\b(fade[ds]?|sun[- ]?faded|yellowed paint|peeling paint|hairline crack|settling crack|carpet flatten|traffic flatten|loose hinge|worn hinge|aged seal|perished rubber|worn tap washer|minor scuff on old paint|curtain fade|sun damage)\b/i,
    guidance: 'Under the Queensland Residential Tenancies and Rooming Accommodation Act, natural ageing and ordinary daily use are fair wear and tear. Tenants are not liable to pay for replacement or repainting.',
    evidenceTip: 'Reference your entry date, tenancy duration, and signed Form 14a Entry Condition Report photos showing normal ageing.',
  },
  {
    classification: 'tenant-damage',
    label: 'Likely Tenant Damage (Beyond Fair Wear and Tear)',
    pattern: /\b(hole in wall|punch|broken glass|cracked tile|carpet burn|iron burn|pet urine|scratched timber|chewed skirting|ripped flyscreen|missing key|broken blind slat|red wine stain|wax spill|unapproved hook|peeled paint from tape|blue tack oil stain)\b/i,
    guidance: 'Accidental or negligent damage goes beyond fair wear and tear. Even where liable, Queensland tenants only owe depreciated replacement value rather than brand-new full cost.',
    evidenceTip: 'Compare against Entry Form 14a to verify the defect was not pre-existing and request itemised quotes showing age depreciation.',
  },
  {
    classification: 'tenant-cleaning-responsibility',
    label: 'Tenant Cleaning Responsibility (End-of-Lease Scope)',
    pattern: /\b(oven|grease|rangehood|soap scum|calcium|mould|grout|window track|cobweb|dust|ceiling fan|skirting|fingerprint|grub mark|pet hair|flea|carpet stain|exhaust fan|dishwasher filter|lint|toilet|mirror streak)\b/i,
    guidance: 'Build-up of grease, soap scum, dust, tracks grime, or pet hair is classified as cleaning rather than fair wear and tear. Rectifying these before handover avoids RTA Form 4 bond disputes.',
    evidenceTip: 'Photograph the cleaned item in daylight immediately after cleaning and keep your GST-inclusive cleaning and carpet steam invoices.',
  },
];

export function classifyFairWearAndTear(issueText = '') {
  const cleaned = String(issueText || '').trim();
  if (!cleaned) {
    return {
      issue: '',
      classification: 'needs-review',
      label: 'Enter a specific inspection item to classify',
      guidance: 'Describe an item such as "faded bedroom curtains", "baked-on oven glass grease", or "iron burn on lounge carpet".',
      evidenceTip: 'Always compare the exit state against your original signed QLD RTA Form 14a Entry Condition Report.',
    };
  }
  for (const rule of FAIR_WEAR_RULES) {
    if (rule.pattern.test(cleaned)) {
      return {
        issue: cleaned,
        classification: rule.classification,
        label: rule.label,
        guidance: rule.guidance,
        evidenceTip: rule.evidenceTip,
      };
    }
  }
  return {
    issue: cleaned,
    classification: 'needs-review',
    label: 'Context-Dependent (Check Entry Form 14a)',
    guidance: 'Queensland property managers assess whether an item matches its documented Entry Condition Report state, allowing for normal ageing over the length of the lease.',
    evidenceTip: 'Pull your signed Form 14a entry notes and photos; if disputed, lodge Form 4 via RTA Web Services and request free RTA dispute resolution.',
  };
}

export function assessBondDeductionRisk(answers = {}) {
  const flags = [];
  let score = 0;

  const checks = [
    { key: 'pets', pts: 25, severity: 'high', title: 'Pet Clause Flea & Carpet Receipt Required', action: 'Book hot-water carpet extraction and licensed QLD flea treatment together with formal receipts.' },
    { key: 'ovenHeavy', pts: 20, severity: 'high', title: 'Oven Glass, Racks & Rangehood Carbon Buildup', action: 'Allow a dedicated caustic-free deep oven soak and rangehood baffle degrease.' },
    { key: 'carpetStains', pts: 20, severity: 'high', title: 'Carpet Traffic Lanes or Spot Staining', action: 'Schedule commercial hot-water extraction after the dry bond clean finishes.' },
    { key: 'tracksBlinds', pts: 15, severity: 'medium', title: 'Sliding Window Tracks, Flyscreens & Blinds', action: 'Include track vacuuming, flyscreen rinse, and blind slat wipe in written scope.' },
    { key: 'noEntryReport', pts: 15, severity: 'medium', title: 'Missing Entry Condition Report (Form 14a) Photos', action: 'Request the agency copy of Form 14a immediately and take dated exit walkthrough photos.' },
    { key: 'tightDeadline', pts: 15, severity: 'medium', title: 'Under 72 Hours Until Key Handover', action: 'Book a morning clean at least 24 hours before handover so a 72-hour free re-clean window covers inspection.' },
    { key: 'outdoorArea', pts: 10, severity: 'low', title: 'Balcony Glass, Garage Oil & Cobweb Checks', action: 'Sweep garage bays, clear cobwebs, and clean balcony glass balustrades.' },
  ];

  for (const c of checks) {
    if (answers[c.key]) {
      score += c.pts;
      flags.push({ code: c.key, severity: c.severity, title: c.title, action: c.action });
    }
  }
  const bounded = Math.min(100, score);
  const level = bounded >= 55 ? 'High Deduction Risk' : bounded >= 25 ? 'Moderate Deduction Risk' : 'Low Deduction Risk';
  return { score: bounded, level, flags };
}

const BASE_BANDS = {
  studio: [270, 330],
  '1': [310, 380],
  '2': [390, 480],
  '3': [490, 610],
  '4': [610, 760],
  '5': [760, 950],
};

const PROP_ADJUST = { apartment: 0, townhouse: 45, house: 65, queenslander: 95 };

export function auditBondCleaningQuote(raw = {}) {
  const bedrooms = BASE_BANDS[String(raw.bedrooms)] ? String(raw.bedrooms) : '2';
  const propertyType = Object.prototype.hasOwnProperty.call(PROP_ADJUST, raw.propertyType) ? raw.propertyType : 'apartment';
  const bathrooms = Math.max(1, Math.min(5, Number(raw.bathrooms) || 1));
  const quotedPrice = Math.max(0, Math.round(Number(raw.quotedPrice) || 0));

  const gstIncluded = raw.gstIncluded || 'unclear';
  const ovenIncluded = raw.ovenIncluded || 'yes';
  const carpetStatus = raw.carpetStatus || 'none';
  const blindsIncluded = raw.blindsIncluded || 'yes';
  const recleanWindow = raw.recleanWindow || '72h_plus';
  const form14aChecklist = raw.form14aChecklist || 'yes';
  const petStatus = raw.petStatus || 'none';
  const abnInsured = raw.abnInsured || 'yes';

  const [bLow, bHigh] = BASE_BANDS[bedrooms];
  const adj = PROP_ADJUST[propertyType];
  const extraBath = Math.max(0, bathrooms - 1);
  const carpetRooms = bedrooms === 'studio' || bedrooms === '1' || bedrooms === '2' ? 2 : bedrooms === '3' ? 3 : 4;

  let marketLow = bLow + adj + extraBath * 55;
  let marketHigh = bHigh + Math.round(adj * 1.25) + extraBath * 75;
  if (carpetStatus !== 'none') {
    marketLow += Math.max(95, carpetRooms * 40);
    marketHigh += Math.max(130, carpetRooms * 52);
  }
  if (petStatus !== 'none') {
    marketLow += 120;
    marketHigh += 165;
  }
  if (blindsIncluded === 'no') {
    marketLow += 60;
    marketHigh += 120;
  }

  let trapScore = 0;
  let extraLow = 0;
  let extraHigh = 0;
  const flags = [];
  const questions = [];

  if (gstIncluded === 'no') {
    const g = Math.round(quotedPrice * 0.1);
    trapScore += 10;
    extraLow += g;
    extraHigh += g;
    flags.push({ code: 'GST_EXCLUDED', severity: 'medium', title: `10% GST adds ~$${g} AUD` });
    questions.push('Confirm final total AUD price inclusive of 10% GST in writing.');
  } else if (gstIncluded === 'unclear') {
    const g = Math.round(quotedPrice * 0.1);
    trapScore += 12;
    extraHigh += g;
    flags.push({ code: 'GST_UNCLEAR', severity: 'medium', title: 'GST status omitted upfront (83% of Brisbane sites omit GST clarity)' });
    questions.push('Does this quote include 10% GST and come with an ABN tax invoice?');
  }

  if (ovenIncluded === 'no') {
    trapScore += 18;
    extraLow += 65;
    extraHigh += 95;
    flags.push({ code: 'OVEN_EXCLUDED', severity: 'high', title: 'Oven interior & rangehood degrease excluded (+$65 to $95)' });
    questions.push('Is internal oven cavity, inner door glass, racks, and rangehood mesh included in the fixed price?');
  }

  if (carpetStatus === 'needed_excluded') {
    const cLow = Math.max(95, carpetRooms * 40);
    const cHigh = Math.max(130, carpetRooms * 52);
    trapScore += 18;
    extraLow += cLow;
    extraHigh += cHigh;
    flags.push({ code: 'CARPET_EXCLUDED', severity: 'high', title: `Carpet steam extraction & receipt excluded (+$${cLow} to $${cHigh})` });
    questions.push(`What is the fixed GST-inclusive price to add hot-water carpet steam cleaning for ${carpetRooms} rooms with a receipt?`);
  }

  if (blindsIncluded === 'no') {
    trapScore += 12;
    extraLow += 60;
    extraHigh += 120;
    flags.push({ code: 'BLINDS_EXCLUDED', severity: 'medium', title: 'Blinds & window tracks excluded (+$60 to $120)' });
    questions.push('Are Venetian or roller blinds and window tracks included, or charged per blind on site?');
  }

  if (petStatus === 'needed_excluded') {
    trapScore += 16;
    extraLow += 120;
    extraHigh += 165;
    flags.push({ code: 'PET_PEST_EXCLUDED', severity: 'high', title: 'Licensed pet flea & pest certificate excluded (+$120 to $165)' });
    questions.push('Can you bundle licensed QLD end-of-lease pet flea treatment with a formal certificate?');
  }

  if (recleanWindow === 'none') {
    trapScore += 20;
    flags.push({ code: 'NO_RECLEAN_WINDOW', severity: 'high', title: 'No written re-clean window (32% of Brisbane guarantee claimers omit this)' });
    questions.push('How many hours or business days do we have to report exit inspection items for a free re-clean?');
  } else if (recleanWindow === 'short_24_48') {
    trapScore += 12;
    flags.push({ code: 'SHORT_RECLEAN_WINDOW', severity: 'medium', title: '24-48h window is shorter than QLD 3-business-day agent inspection window' });
    questions.push('Will you extend the written re-clean window to at least 72 hours (or 5 days) to match QLD Form 14a timeframes?');
  }

  if (form14aChecklist === 'no') {
    trapScore += 10;
    flags.push({ code: 'NO_FORM14A_SCOPE', severity: 'medium', title: 'No written QLD RTA Form 14a scope provided (only 6% of sites cite Form 14a)' });
    questions.push('Will you email your exact room-by-room QLD RTA Form 14a checklist before booking?');
  }

  if (abnInsured !== 'yes') {
    trapScore += 8;
    flags.push({ code: 'NO_ABN_LIABILITY', severity: 'low', title: 'ABN or public liability insurance unverified' });
    questions.push('What is your active 11-digit ABN and current public liability insurance coverage amount?');
  }

  if (quotedPrice > 0 && quotedPrice < Math.round(marketLow * 0.72)) {
    trapScore += 22;
    flags.unshift({ code: 'BAIT_LOW_QUOTE', severity: 'high', title: `Quote is $${marketLow - quotedPrice} below realistic 2026 Brisbane labour floor` });
    questions.unshift('Is this a capped fixed price to pass exit inspection, or are cleaner hours capped with hourly surcharges?');
  }

  const finalScore = Math.min(100, trapScore);
  const verdict =
    finalScore >= 65
      ? 'Severe Bait-Quote Warning'
      : finalScore >= 40
        ? 'High Hidden-Fee Risk'
        : finalScore >= 18
          ? 'Moderate Trap Risk'
          : 'Low Risk / Transparent Quote';

  return {
    trapScore: finalScore,
    verdict,
    quotedPrice,
    projectedLow: quotedPrice + extraLow,
    projectedHigh: quotedPrice + extraHigh,
    marketLow,
    marketHigh,
    flags,
    questions,
  };
}

export function toForm14aPhotoLogCsv() {
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = [
    'Item_ID,Room_Section,Critical_Fail_Point,QLD_RTA_Form14a_Checkpoint,Cleaned_Yes_No,Exit_Photo_Ref,Fair_Wear_Note',
  ];
  for (const item of getAllChecklistItems()) {
    rows.push(
      [
        esc(item.id.toUpperCase()),
        esc(item.sectionTitle),
        esc(item.critical ? 'YES' : 'NO'),
        esc(item.text),
        esc(''),
        esc(`${item.id}-exit.jpg`),
        esc(''),
      ].join(',')
    );
  }
  return rows.join('\n') + '\n';
}
