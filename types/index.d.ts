export interface ChecklistItem {
  id: string;
  critical: boolean;
  text: string;
}

export interface ChecklistSection {
  id: string;
  title: string;
  weight: 'critical' | 'high' | 'standard';
  items: readonly ChecklistItem[];
}

export interface StudyBenchmarks2026 {
  readonly checkedDate: string;
  readonly readableSites: number;
  readonly candidatesChecked: number;
  readonly publishesFullBondPricingPct: number;
  readonly noFullBondPricePct: number;
  readonly quoteOnlyPct: number;
  readonly teaserPricingOnlyPct: number;
  readonly disclosesGstPct: number;
  readonly omitsGstPct: number;
  readonly disclosesExcludedAddonsPct: number;
  readonly claimsBondGuaranteePct: number;
  readonly guaranteeClaimersWithoutWindowPct: number;
  readonly citesReiqOrRtaPct: number;
  readonly citesForm14aExplicitPct: number;
  readonly publishesAbnPct: number;
  readonly explicitPublicLiabilityPct: number;
  readonly sourceUrl: string;
}

export declare const STUDY_BENCHMARKS_2026: StudyBenchmarks2026;
export declare const FORM14A_CHECKLIST: readonly ChecklistSection[];

export declare function getAllChecklistItems(): Array<
  ChecklistItem & { sectionId: string; sectionTitle: string }
>;

export declare function scoreForm14aChecklist(completedIds?: string[]): {
  totalItems: number;
  completedCount: number;
  remainingCount: number;
  completionPct: number;
  readiness: string;
  missingCriticalCount: number;
  missingCritical: Array<{ id: string; section: string; text: string }>;
  sections: Array<{ id: string; title: string; completed: number; total: number; pct: number }>;
};

export declare function classifyFairWearAndTear(issueText?: string): {
  issue: string;
  classification: 'fair-wear-and-tear' | 'tenant-damage' | 'tenant-cleaning-responsibility' | 'needs-review';
  label: string;
  guidance: string;
  evidenceTip: string;
};

export declare function assessBondDeductionRisk(answers?: {
  pets?: boolean;
  ovenHeavy?: boolean;
  carpetStains?: boolean;
  tracksBlinds?: boolean;
  noEntryReport?: boolean;
  tightDeadline?: boolean;
  outdoorArea?: boolean;
}): {
  score: number;
  level: string;
  flags: Array<{ code: string; severity: string; title: string; action: string }>;
};

export declare function auditBondCleaningQuote(input?: {
  bedrooms?: 'studio' | '1' | '2' | '3' | '4' | '5';
  propertyType?: 'apartment' | 'townhouse' | 'house' | 'queenslander';
  bathrooms?: number;
  quotedPrice?: number;
  gstIncluded?: 'yes' | 'no' | 'unclear';
  ovenIncluded?: 'yes' | 'no';
  carpetStatus?: 'none' | 'included' | 'needed_excluded';
  blindsIncluded?: 'yes' | 'no';
  recleanWindow?: '72h_plus' | 'short_24_48' | 'none';
  form14aChecklist?: 'yes' | 'no';
  petStatus?: 'none' | 'included' | 'needed_excluded';
  abnInsured?: 'yes' | 'unclear' | 'no';
}): {
  trapScore: number;
  verdict: string;
  quotedPrice: number;
  projectedLow: number;
  projectedHigh: number;
  marketLow: number;
  marketHigh: number;
  flags: Array<{ code: string; severity: string; title: string }>;
  questions: string[];
};

export declare function toForm14aPhotoLogCsv(): string;
