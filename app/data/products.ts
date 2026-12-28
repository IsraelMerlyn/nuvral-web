import type { CaseStudyId } from '~/data/case-studies'

export type ProductSlug =
  | 'predicops'
  | 'koreon'
  | 'ordis'
  | 'cronos'
  | 'cedix'
  | 'cove'
  | 'lotex'

export type ProductCategory = 'web-ai' | 'offline-apps'
export type ProductStatus = 'production' | 'available' | 'closed-beta'
export type DeploymentMode = 'saas' | 'on-premise' | 'offline'

/**
 * Structural metadata for the official 7-product "Suite by Nuvral Software".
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
}

export const PRODUCTS: readonly ProductDefinition[] = [
  {
    slug: 'predicops',
    name: 'Predicops',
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
    slug: 'koreon',
    name: 'Koreon',
    category: 'web-ai',
    status: 'production',
    defaultDeployment: 'saas',
    version: 'v2.1',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.koreon',
    caseStudyId: 'koreon',
  },
  {
    slug: 'ordis',
    name: 'Ordis',
    category: 'web-ai',
    status: 'available',
    defaultDeployment: 'saas',
    version: 'v1.5',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.ordis',
  },
  {
    slug: 'cronos',
    name: 'Cronos',
    category: 'web-ai',
    status: 'available',
    defaultDeployment: 'saas',
    version: 'v1.8',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.cronos',
  },
  {
    slug: 'cedix',
    name: 'CediX',
    category: 'web-ai',
    status: 'available',
    defaultDeployment: 'saas',
    version: 'v1.4',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.cedix',
  },
  {
    slug: 'cove',
    name: 'Cove',
    category: 'offline-apps',
    status: 'production',
    defaultDeployment: 'offline',
    version: 'v2.0',
    checkKeys: ['check1', 'check2', 'check3'],
    capabilityKeys: ['cap1', 'cap2', 'cap3', 'cap4'],
    i18nKey: 'products.items.cove',
    caseStudyId: 'cove',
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

/**
 * Backward-compatible query-parameter slug aliases so historical links resolve
 * cleanly to the current canonical Suite by Nuvral Software identifiers.
 */
const LEGACY_PRODUCT_SLUG_MAP: Readonly<Record<string, ProductSlug>> = {
  'clinic-core': 'koreon',
  consult: 'ordis',
  'puntoverde-pos': 'cove',
  'cronos-stps': 'cronos',
}

export function resolveProductSlug(slug: string | undefined): ProductSlug | undefined {
  if (!slug) return undefined
  const normalized = slug.trim().toLowerCase()
  const mapped = LEGACY_PRODUCT_SLUG_MAP[normalized] ?? normalized
  const match = PRODUCTS.find((product) => product.slug === mapped)
  return match?.slug
}

export function getProductBySlug(slug: string | undefined): ProductDefinition | undefined {
  const canonical = resolveProductSlug(slug)
  if (!canonical) return undefined
  return PRODUCTS.find((product) => product.slug === canonical)
}
