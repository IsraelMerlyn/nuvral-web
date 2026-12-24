export type CaseStudySector = 'all' | 'public' | 'health' | 'retail'
export type CaseStudyId = 'predicops' | 'clinic-core' | 'puntoverde-pos'

export interface CaseStudyKpi {
  readonly value: string
  readonly labelKey: string
}

export interface AuditComparisonVisual {
  readonly manualBarPercent: number
  readonly automatedBarPercent: number
  readonly automatedDurationValue: string
}

/**
 * Detailed production case study with mathematically consistent KPIs.
 * PREDICOPS compares 14 minutes against 3 to 5 days (>98% reduction).
 */
export interface CaseStudyDefinition {
  readonly id: CaseStudyId
  readonly productSlug: 'predicops' | 'clinic-core' | 'puntoverde-pos'
  readonly sector: Exclude<CaseStudySector, 'all'>
  readonly featured: boolean
  readonly kpis: readonly [CaseStudyKpi, CaseStudyKpi]
  readonly i18nKey: string
  readonly comparison?: AuditComparisonVisual
}

export const CASE_STUDY_SECTORS: readonly CaseStudySector[] = [
  'all',
  'public',
  'health',
  'retail',
] as const

export const CASE_STUDIES: readonly CaseStudyDefinition[] = [
  {
    id: 'predicops',
    productSlug: 'predicops',
    sector: 'public',
    featured: true,
    kpis: [
      { value: '>98%', labelKey: 'caseStudies.items.predicops.kpi1Label' },
      { value: '100%', labelKey: 'caseStudies.items.predicops.kpi2Label' },
    ],
    i18nKey: 'caseStudies.items.predicops',
    comparison: {
      manualBarPercent: 100,
      automatedBarPercent: 6,
      automatedDurationValue: '14 min',
    },
  },
  {
    id: 'clinic-core',
    productSlug: 'clinic-core',
    sector: 'health',
    featured: false,
    kpis: [
      { value: '2', labelKey: 'caseStudies.items.clinic-core.kpi1Label' },
      { value: '0%', labelKey: 'caseStudies.items.clinic-core.kpi2Label' },
    ],
    i18nKey: 'caseStudies.items.clinic-core',
  },
  {
    id: 'puntoverde-pos',
    productSlug: 'puntoverde-pos',
    sector: 'retail',
    featured: false,
    kpis: [
      { value: '100%', labelKey: 'caseStudies.items.puntoverde-pos.kpi1Label' },
      { value: '< 1 min', labelKey: 'caseStudies.items.puntoverde-pos.kpi2Label' },
    ],
    i18nKey: 'caseStudies.items.puntoverde-pos',
  },
] as const
