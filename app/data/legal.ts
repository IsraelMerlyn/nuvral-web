export type LegalSlug = 'terminos' | 'licencia' | 'privacidad' | 'cookies'

export interface LegalDocumentMeta {
  readonly slug: LegalSlug
  readonly version: string
  readonly lastUpdatedIso: string
  readonly sectionIds: readonly string[]
  readonly i18nKey: string
}

/**
 * Registry of the four Mexican B2B legal routes under /legal/[slug].
 * Section IDs drive the table of contents and IntersectionObserver Scrollspy.
 */
export const LEGAL_DOCUMENTS: readonly LegalDocumentMeta[] = [
  {
    slug: 'terminos',
    version: 'v1.0',
    lastUpdatedIso: '2026-04-01',
    sectionIds: [
      'objeto',
      'contratacion',
      'obligaciones',
      'propiedad-intelectual',
      'limitacion',
      'jurisdiccion',
    ],
    i18nKey: 'legal.docs.terminos',
  },
  {
    slug: 'licencia',
    version: 'v1.0',
    lastUpdatedIso: '2026-04-01',
    sectionIds: [
      'alcance',
      'modalidades',
      'restricciones',
      'soporte',
      'auditoria',
      'terminacion',
    ],
    i18nKey: 'legal.docs.licencia',
  },
  {
    slug: 'privacidad',
    version: 'v1.0',
    lastUpdatedIso: '2026-04-01',
    sectionIds: [
      'responsable',
      'datos-recabados',
      'finalidades',
      'ia-local',
      'arco',
      'autoridad',
    ],
    i18nKey: 'legal.docs.privacidad',
  },
  {
    slug: 'cookies',
    version: 'v1.0',
    lastUpdatedIso: '2026-04-01',
    sectionIds: [
      'definicion',
      'categorias',
      'control',
      'terceros',
      'vigencia',
      'actualizaciones',
    ],
    i18nKey: 'legal.docs.cookies',
  },
] as const

export function isLegalSlug(value: string): value is LegalSlug {
  return LEGAL_DOCUMENTS.some((doc) => doc.slug === value)
}

export function getLegalDocument(slug: LegalSlug): LegalDocumentMeta {
  const match = LEGAL_DOCUMENTS.find((doc) => doc.slug === slug)
  if (!match) {
    throw new Error(`Unknown legal document slug: ${slug}`)
  }
  return match
}
