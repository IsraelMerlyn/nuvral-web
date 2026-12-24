import type { CaseStudyId } from '~/data/case-studies'

export type ProductSlug =
  | 'predicops'
  | 'cronos-stps'
  | 'clinic-core'
  | 'consult'
  | 'evaluador-cv-ia'
  | 'puntoverde-pos'
  | 'lotex'

export type ProductCategory = 'web-ai' | 'offline-apps'
export type ProductStatus = 'production' | 'available' | 'closed-beta'
export type DeploymentMode = 'saas' | 'on-premise' | 'offline'

/**
 * Structural metadata for each Nuvral software platform.
 * Visible labels and copy live exclusively in i18n/locales/*.json under i18nKey.
 */
export interface ProductDefinition {
  readonly slug: ProductSlug
  readonly name: string
  readonly category: ProductCategory
  readonly status: ProductStatus
  readonly defaultDeployment: DeploymentMode
  readonly version: string
  readonly checkKeys: readonly [string, string, string]
  readonly capabilityKeys: readonly [string, string, string, string]
  readonly i18nKey: string
  readonly caseStudyId?: CaseStudyId
  readonly platformBadge?: string
  readonly hasBetaPill?: boolean
  readonly featuredWide?: boolean
}

export const PRODUCTS: readonly ProductDefinition[] = [
  {
    slug: 'predicops',
    name: 'PREDICOPS',
    category: 'web-ai',
    status: 'production',
    defaultDeployment: 'on-premise',
    version: 'v2.4',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.predicops',
    caseStudyId: 'predicops',
  },
  {
    slug: 'cronos-stps',
    name: 'Cronos STPS',
    category: 'web-ai',
    status: 'available',
    defaultDeployment: 'saas',
    version: 'v1.8',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.cronos-stps',
  },
  {
    slug: 'clinic-core',
    name: 'Clinic-Core',
    category: 'web-ai',
    status: 'production',
    defaultDeployment: 'saas',
    version: 'v2.1',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.clinic-core',
    caseStudyId: 'clinic-core',
  },
  {
    slug: 'consult',
    name: 'Consult',
    category: 'web-ai',
    status: 'available',
    defaultDeployment: 'saas',
    version: 'v1.5',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.consult',
  },
  {
    slug: 'evaluador-cv-ia',
    name: 'Evaluador CV IA',
    category: 'web-ai',
    status: 'available',
    defaultDeployment: 'on-premise',
    version: 'v1.2',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.evaluador-cv-ia',
  },
  {
    slug: 'puntoverde-pos',
    name: 'PuntoVerde POS',
    category: 'offline-apps',
    status: 'production',
    defaultDeployment: 'offline',
    version: 'v2.0',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.puntoverde-pos',
    caseStudyId: 'puntoverde-pos',
    platformBadge: 'Flutter Desktop',
  },
  {
    slug: 'lotex',
    name: 'LoteX',
    category: 'offline-apps',
    status: 'closed-beta',
    defaultDeployment: 'offline',
    version: 'v0.9',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.lotex',
    platformBadge: 'Android Nativo',
    hasBetaPill: true,
  },
] as const

export const WEB_AI_PRODUCTS: readonly ProductDefinition[] = PRODUCTS.filter(
  (product) => product.category === 'web-ai',
)

export const OFFLINE_APP_PRODUCTS: readonly ProductDefinition[] = PRODUCTS.filter(
  (product) => product.category === 'offline-apps',
)

export function getProductBySlug(slug: string | undefined): ProductDefinition | undefined {
  if (!slug) return undefined
  return PRODUCTS.find((product) => product.slug === slug)
}
