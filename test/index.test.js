import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FORM14A_CHECKLIST,
  STUDY_BENCHMARKS_2026,
  getAllChecklistItems,
  scoreForm14aChecklist,
  classifyFairWearAndTear,
  assessBondDeductionRisk,
  auditBondCleaningQuote,
  toForm14aPhotoLogCsv,
} from '../src/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('FORM14A_CHECKLIST contains exactly 7 sections and 37 checkpoints', () => {
  assert.equal(FORM14A_CHECKLIST.length, 7);
  assert.equal(getAllChecklistItems().length, 37);
  assert.equal(STUDY_BENCHMARKS_2026.readableSites, 72);
});

test('scoreForm14aChecklist scores empty, partial, and complete checklists accurately', () => {
  const empty = scoreForm14aChecklist([]);
  assert.equal(empty.completionPct, 0);
  assert.equal(empty.readiness, 'Not Ready for Handover');
  assert.ok(empty.missingCriticalCount >= 14);

  const allIds = getAllChecklistItems().map((i) => i.id);
  const full = scoreForm14aChecklist(allIds);
  assert.equal(full.completionPct, 100);
  assert.equal(full.missingCriticalCount, 0);
  assert.equal(full.readiness, 'Inspection Ready (100% Complete)');
});

test('classifyFairWearAndTear distinguishes fair wear, tenant cleaning, and tenant damage', () => {
  assert.equal(classifyFairWearAndTear('sun faded curtains in lounge').classification, 'fair-wear-and-tear');
  assert.equal(classifyFairWearAndTear('baked-on oven glass grease and rangehood filter').classification, 'tenant-cleaning-responsibility');
  assert.equal(classifyFairWearAndTear('iron burn on bedroom carpet').classification, 'tenant-damage');
  assert.equal(classifyFairWearAndTear('mystery mark on garage shelf').classification, 'needs-review');
});

test('assessBondDeductionRisk flags high-risk handover scenarios cleanly', () => {
  const high = assessBondDeductionRisk({ pets: true, ovenHeavy: true, carpetStains: true });
  assert.equal(high.score, 65);
  assert.equal(high.level, 'High Deduction Risk');
  assert.equal(high.flags.length, 3);

  const low = assessBondDeductionRisk({});
  assert.equal(low.score, 0);
  assert.equal(low.level, 'Low Deduction Risk');
});

test('auditBondCleaningQuote catches bait quotes vs transparent all-in quotes', () => {
  const bait = auditBondCleaningQuote({
    bedrooms: '2',
    propertyType: 'apartment',
    bathrooms: 1,
    quotedPrice: 199,
    gstIncluded: 'unclear',
    ovenIncluded: 'no',
    carpetStatus: 'needed_excluded',
    blindsIncluded: 'no',
    recleanWindow: 'none',
    form14aChecklist: 'no',
    abnInsured: 'unclear',
  });
  assert.ok(bait.trapScore >= 80);
  assert.equal(bait.verdict, 'Severe Bait-Quote Warning');
  assert.ok(bait.projectedHigh > bait.quotedPrice);

  const clean = auditBondCleaningQuote({
    bedrooms: '3',
    propertyType: 'house',
    bathrooms: 2,
    quotedPrice: 780,
    gstIncluded: 'yes',
    ovenIncluded: 'yes',
    carpetStatus: 'included',
    blindsIncluded: 'yes',
    recleanWindow: '72h_plus',
    form14aChecklist: 'yes',
    petStatus: 'none',
    abnInsured: 'yes',
  });
  assert.equal(clean.trapScore, 0);
  assert.equal(clean.verdict, 'Low Risk / Transparent Quote');
});

test('toForm14aPhotoLogCsv emits 38 lines (header + 37 rows) and CLI runs cleanly', () => {
  const csv = toForm14aPhotoLogCsv();
  assert.equal(csv.trim().split('\n').length, 38);

  const cliOut = execFileSync(process.execPath, [
    path.join(ROOT, 'bin', 'cli.js'),
    '--wear=sun faded bedroom curtains',
  ], { encoding: 'utf8' });
  const parsed = JSON.parse(cliOut);
  assert.equal(parsed.classification, 'fair-wear-and-tear');
});
