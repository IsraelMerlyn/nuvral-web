import type { DeploymentMode } from '~/data/products'

export type PrimaryServiceSlug =
  | 'whatsapp-ia'
  | 'sitios-b2b'
  | 'correos-oficina'
  | 'seo-local'
  | 'software-apps-medida'

export type SpecializedServiceSlug =
  | 'ecommerce'
  | 'integracion-apis'
  | 'dashboards-bi'
  | 'poliza-soporte'

export type ServiceSlug = PrimaryServiceSlug | SpecializedServiceSlug

export type ServiceTier = 'primary' | 'specialized'

export type ServiceIconKey =
  | 'bot'
  | 'layout-template'
  | 'mail'
  | 'map-pin'
  | 'smartphone'
  | 'shopping-bag'
  | 'git-merge'
  | 'bar-chart-3'
  | 'shield-check'

export type EcosystemIconKey =
  | 'globe'
  | 'cloud'
  | 'message-circle'
  | 'server'

export interface ServiceTag {
  readonly label?: string
  readonly i18nKey?: string
}

/**
 * B2B service definition mapped to Lucide icons, catalog tier, and default
 * deployment mode for the interactive diagnostic estimator.
 */
export interface ServiceDefinition {
  readonly slug: ServiceSlug
  readonly tier: ServiceTier
  readonly icon: ServiceIconKey
  readonly defaultDeployment: DeploymentMode
  readonly i18nKey: string
  readonly isHook?: boolean
  readonly tags?: readonly ServiceTag[]
}

export interface ManagedProviderDefinition {
  readonly id: string
  readonly name: string
  readonly icon: EcosystemIconKey
  readonly i18nKey: string
}

export const PRIMARY_SERVICES: readonly ServiceDefinition[] = [
  {
    slug: 'whatsapp-ia',
    tier: 'primary',
    icon: 'bot',
    defaultDeployment: 'on-premise',
    i18nKey: 'services.items.whatsapp-ia',
    isHook: true,
    tags: [
      { label: 'WhatsApp Business' },
      { i18nKey: 'services.tags.ai247' },
      { i18nKey: 'services.tags.autoScheduling' },
    ],
  },
  {
    slug: 'sitios-b2b',
    tier: 'primary',
    icon: 'layout-template',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.sitios-b2b',
    tags: [
      { i18nKey: 'services.webTags.domainNeubox' },
      { i18nKey: 'services.webTags.seoBase' },
      { i18nKey: 'services.webTags.cdnSsl' },
    ],
  },
  {
    slug: 'correos-oficina',
    tier: 'primary',
    icon: 'mail',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.correos-oficina',
    tags: [
      { i18nKey: 'services.tags.ownDomain' },
      { i18nKey: 'services.tags.antiSpam' },
      { i18nKey: 'services.tags.safeMigration' },
    ],
  },
  {
    slug: 'seo-local',
    tier: 'primary',
    icon: 'map-pin',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.seo-local',
    tags: [
      { label: 'Google Maps' },
      { i18nKey: 'services.tags.localSeo' },
      { i18nKey: 'services.tags.callReports' },
    ],
  },
  {
    slug: 'software-apps-medida',
    tier: 'primary',
    icon: 'smartphone',
    defaultDeployment: 'offline',
    i18nKey: 'services.items.software-apps-medida',
    tags: [
      { i18nKey: 'services.mobileTags.nativeAndroid' },
      { i18nKey: 'services.mobileTags.nativeIos' },
      { label: 'Flutter' },
      { label: 'Offline-First' },
    ],
  },
] as const

export const SPECIALIZED_SERVICES: readonly ServiceDefinition[] = [
  {
    slug: 'ecommerce',
    tier: 'specialized',
    icon: 'shopping-bag',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.ecommerce',
  },
  {
    slug: 'integracion-apis',
    tier: 'specialized',
    icon: 'git-merge',
    defaultDeployment: 'on-premise',
    i18nKey: 'services.items.integracion-apis',
  },
  {
    slug: 'dashboards-bi',
    tier: 'specialized',
    icon: 'bar-chart-3',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.dashboards-bi',
  },
  {
    slug: 'poliza-soporte',
    tier: 'specialized',
    icon: 'shield-check',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.poliza-soporte',
  },
] as const

export const SERVICES: readonly ServiceDefinition[] = [
  ...PRIMARY_SERVICES,
  ...SPECIALIZED_SERVICES,
] as const

/**
 * Managed infrastructure and third-party ecosystem used across client deployments.
 * Presented strictly as managed providers (no partner certification claims).
 */
export const MANAGED_PROVIDERS: readonly ManagedProviderDefinition[] = [
  {
    id: 'neubox',
    name: 'Neubox',
    icon: 'globe',
    i18nKey: 'services.ecosystem.items.neubox',
  },
  {
    id: 'cdn',
    name: 'Netlify / Cloudflare',
    icon: 'cloud',
    i18nKey: 'services.ecosystem.items.cdn',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    icon: 'message-circle',
    i18nKey: 'services.ecosystem.items.whatsapp',
  },
  {
    id: 'linux',
    name: 'Linux / Docker',
    icon: 'server',
    i18nKey: 'services.ecosystem.items.linux',
  },
] as const

const LEGACY_SERVICE_SLUG_MAP: Readonly<Record<string, ServiceSlug>> = {
  'agentes-ia': 'whatsapp-ia',
  'ia-servidores-propios': 'whatsapp-ia',
  'software-a-medida': 'software-apps-medida',
  'apps-moviles': 'software-apps-medida',
  'modernizacion-apis': 'integracion-apis',
  'talento-ti': 'software-apps-medida',
}

export function resolveServiceSlug(slug: string | undefined): ServiceSlug | undefined {
  if (!slug) return undefined
  const normalized = slug.trim().toLowerCase()
  const mapped = LEGACY_SERVICE_SLUG_MAP[normalized] ?? normalized
  const match = SERVICES.find((service) => service.slug === mapped)
  return match?.slug
}

export function getServiceBySlug(slug: string | undefined): ServiceDefinition | undefined {
  const canonical = resolveServiceSlug(slug)
  if (!canonical) return undefined
  return SERVICES.find((service) => service.slug === canonical)
}
