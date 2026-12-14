#!/usr/bin/env node
import {
  FORM14A_CHECKLIST,
  STUDY_BENCHMARKS_2026,
  scoreForm14aChecklist,
  classifyFairWearAndTear,
  assessBondDeductionRisk,
  auditBondCleaningQuote,
  toForm14aPhotoLogCsv,
} from '../src/index.js';

const argv = process.argv.slice(2);
const flags = Object.fromEntries(
  argv
    .filter((a) => a.startsWith('--'))
    .map((a) => {
      const idx = a.indexOf('=');
      if (idx === -1) return [a.slice(2), 'true'];
      return [a.slice(2, idx), a.slice(idx + 1)];
    })
);

if (flags.help || argv.length === 0) {
  console.log(`qld-rta-form14a-checklist v1.0.0

Usage:
  qld-rta-form14a-checklist --checklist
  qld-rta-form14a-checklist --score=k1,k2,k3,b1,b2
  qld-rta-form14a-checklist --wear="sun faded bedroom curtains"
  qld-rta-form14a-checklist --risk --pets --ovenHeavy
  qld-rta-form14a-checklist --audit-quote --beds=2 --type=apartment --price=199 --gst=unclear --oven=no --carpet=needed_excluded --window=none
  qld-rta-form14a-checklist --csv
  qld-rta-form14a-checklist --benchmarks
`);
  process.exit(0);
}

if (flags.checklist) {
  console.log(JSON.stringify(FORM14A_CHECKLIST, null, 2));
} else if (flags.csv) {
  process.stdout.write(toForm14aPhotoLogCsv());
} else if (flags.benchmarks) {
  console.log(JSON.stringify(STUDY_BENCHMARKS_2026, null, 2));
} else if (flags.score !== undefined) {
  const ids = flags.score === 'true' ? [] : flags.score.split(',').filter(Boolean);
  console.log(JSON.stringify(scoreForm14aChecklist(ids), null, 2));
} else if (flags.wear !== undefined) {
  console.log(JSON.stringify(classifyFairWearAndTear(flags.wear === 'true' ? '' : flags.wear), null, 2));
} else if (flags.risk) {
  console.log(
    JSON.stringify(
      assessBondDeductionRisk({
        pets: flags.pets === 'true',
        ovenHeavy: flags.ovenHeavy === 'true',
        carpetStains: flags.carpetStains === 'true',
        tracksBlinds: flags.tracksBlinds === 'true',
        noEntryReport: flags.noEntryReport === 'true',
        tightDeadline: flags.tightDeadline === 'true',
        outdoorArea: flags.outdoorArea === 'true',
      }),
      null,
      2
    )
  );
} else if (flags['audit-quote']) {
  console.log(
    JSON.stringify(
      auditBondCleaningQuote({
        bedrooms: flags.beds || '2',
        propertyType: flags.type || 'apartment',
        bathrooms: Number(flags.baths || 1),
        quotedPrice: Number(flags.price || 0),
        gstIncluded: flags.gst || 'unclear',
        ovenIncluded: flags.oven || 'yes',
        carpetStatus: flags.carpet || 'none',
        blindsIncluded: flags.blinds || 'yes',
        recleanWindow: flags.window || '72h_plus',
        form14aChecklist: flags.form14a || 'yes',
        petStatus: flags.pets || 'none',
        abnInsured: flags.abn || 'yes',
      }),
      null,
      2
    )
  );
} else {
  console.error('Unknown command. Run with --help for usage.');
  process.exit(1);
}
