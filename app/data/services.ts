import type { DeploymentMode } from '~/data/products'

export type ServiceSlug =
  | 'agentes-ia'
  | 'ia-servidores-propios'
  | 'talento-ti'
  | 'software-a-medida'
  | 'sitios-b2b'
  | 'modernizacion-apis'
  | 'apps-moviles'

export type ServiceIconKey =
  | 'bot'
  | 'server'
  | 'users'
  | 'code-2'
  | 'layout-template'
  | 'git-merge'
  | 'smartphone'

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
 * Specialized engineering service metadata mapped to Lucide icons
 * and default deployment mode for the interactive diagnostic estimator.
 */
export interface ServiceDefinition {
  readonly slug: ServiceSlug
  readonly icon: ServiceIconKey
  readonly defaultDeployment: DeploymentMode
  readonly i18nKey: string
  readonly featuredWide?: boolean
  readonly tags?: readonly ServiceTag[]
}

export interface ManagedProviderDefinition {
  readonly id: string
  readonly name: string
  readonly icon: EcosystemIconKey
  readonly i18nKey: string
}

export const SERVICES: readonly ServiceDefinition[] = [
  {
    slug: 'agentes-ia',
    icon: 'bot',
    defaultDeployment: 'on-premise',
    i18nKey: 'services.items.agentes-ia',
  },
  {
    slug: 'ia-servidores-propios',
    icon: 'server',
    defaultDeployment: 'on-premise',
    i18nKey: 'services.items.ia-servidores-propios',
  },
  {
    slug: 'talento-ti',
    icon: 'users',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.talento-ti',
  },
  {
    slug: 'software-a-medida',
    icon: 'code-2',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.software-a-medida',
  },
  {
    slug: 'sitios-b2b',
    icon: 'layout-template',
    defaultDeployment: 'saas',
    i18nKey: 'services.items.sitios-b2b',
    tags: [
      { i18nKey: 'services.webTags.domainNeubox' },
      { i18nKey: 'services.webTags.corporateEmail' },
      { i18nKey: 'services.webTags.cdnSsl' },
    ],
  },
  {
    slug: 'modernizacion-apis',
    icon: 'git-merge',
    defaultDeployment: 'on-premise',
    i18nKey: 'services.items.modernizacion-apis',
  },
  {
    slug: 'apps-moviles',
    icon: 'smartphone',
    defaultDeployment: 'offline',
    i18nKey: 'services.items.apps-moviles',
    featuredWide: true,
    tags: [
      { i18nKey: 'services.mobileTags.nativeAndroid' },
      { i18nKey: 'services.mobileTags.nativeIos' },
      { label: 'Flutter' },
      { label: 'Google Play & App Store' },
    ],
  },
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

export function getServiceBySlug(slug: string | undefined): ServiceDefinition | undefined {
  if (!slug) return undefined
  return SERVICES.find((service) => service.slug === slug)
}
