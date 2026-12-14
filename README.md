# qld-rta-form14a-checklist

Zero-dependency MIT JavaScript module and CLI implementing the **Queensland RTA Form 14a 37-point exit inspection scorer**, **fair-wear-and-tear classifier**, **bond deduction risk model**, and **Brisbane quote red-flag auditor** (calibrated against our 14 December 2026 empirical audit of 72 Greater Brisbane bond cleaning websites).

- Documentation & API Reference (GitHub Pages): [jeremy665.github.io/qld-rta-form14a-checklist](https://jeremy665.github.io/qld-rta-form14a-checklist/)
- Interactive Browser Checklist & Printable A4 PDF: [QLD RTA Form 14a Bond Cleaning Checklist](https://bondcleanbrisbane.com/bond-cleaning-checklist-brisbane/)
- 2026 Brisbane 72-Cleaner Transparency Study & Quote Red-Flag Auditor: [2026 Brisbane Transparency Study](https://bondcleanbrisbane.com/brisbane-bond-cleaning-transparency-study-2026/)
- 2026 Brisbane AUD Cost Calculator: [Bond Cleaning Prices Brisbane](https://bondcleanbrisbane.com/bond-cleaning-prices-brisbane/)
- Public OpenAPI 3.1 Estimator Specification: [bondcleanbrisbane.com/openapi.json](https://bondcleanbrisbane.com/openapi.json)

## Install

```bash
npm install qld-rta-form14a-checklist
```

## JavaScript / TypeScript Usage

```js
import {
  scoreForm14aChecklist,
  classifyFairWearAndTear,
  assessBondDeductionRisk,
  auditBondCleaningQuote,
  toForm14aPhotoLogCsv,
} from 'qld-rta-form14a-checklist';

// 1. Score 37-point QLD RTA Form 14a completion
const score = scoreForm14aChecklist(['k1', 'k2', 'k3', 'b1', 'b2', 'b3']);
console.log(score.completionPct, score.readiness, score.missingCriticalCount);

// 2. Classify fair wear and tear vs tenant cleaning vs tenant damage
const wear = classifyFairWearAndTear('sun faded curtains in master bedroom');
console.log(wear.classification, wear.guidance);

// 3. Model end-of-lease bond deduction risk
const risk = assessBondDeductionRisk({ pets: true, ovenHeavy: true, carpetStains: true });
console.log(risk.score, risk.level);

// 4. Audit a Brisbane bond cleaning quote for hidden fees and missing safeguards
const audit = auditBondCleaningQuote({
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
console.log(audit.trapScore, audit.verdict, audit.projectedLow, audit.projectedHigh);

// 5. Export 37-row CSV handover photo log
const csv = toForm14aPhotoLogCsv();
```

## CLI Usage

```bash
npx qld-rta-form14a-checklist --checklist
npx qld-rta-form14a-checklist --score=k1,k2,k3,b1,b2
npx qld-rta-form14a-checklist --wear="baked-on oven glass grease"
npx qld-rta-form14a-checklist --risk --pets --ovenHeavy
npx qld-rta-form14a-checklist --audit-quote --beds=2 --type=apartment --price=199 --gst=unclear --oven=no --carpet=needed_excluded --window=none
npx qld-rta-form14a-checklist --csv > form14a-photo-log.csv
npx qld-rta-form14a-checklist --benchmarks
```

## 2026 Brisbane Transparency Study Summary (`n = 72` Readable Sites)

From our 14 December 2026 observational audit of 72 readable Greater Brisbane bond cleaning websites:

- **54% (39/72)** omit full-property AUD bond clean pricing upfront (49% quote-only, 6% sub-$100 teaser headlines only)
- **83% (60/72)** omit explicit GST pricing disclosure (`inc. GST` or `+ GST`)
- **58% (42/72)** do not clearly disclose common excluded add-ons upfront (carpet steam, pest, blinds, full wall wash)
- **32% (15/47)** of operators advertising a bond-back guarantee omit a published written re-clean window
- **Only 6% (4/72)** explicitly cite **Queensland RTA Form 14a**
- **Only 14% (10/72)** publish an 11-digit ABN and **19% (14/72)** explicitly name public liability insurance

Full CC-BY-4.0 dataset and browser auditor: [https://bondcleanbrisbane.com/brisbane-bond-cleaning-transparency-study-2026/](https://bondcleanbrisbane.com/brisbane-bond-cleaning-transparency-study-2026/)

## License

MIT. Maintained by [Bond Clean Brisbane](https://bondcleanbrisbane.com/).
