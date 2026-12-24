import type { DeploymentMode } from '~/data/products'

export type ServiceSlug =
  | 'agentes-ia'
  | 'ia-servidores-propios'
  | 'talento-ti'
  | 'software-a-medida'
  | 'sitios-b2b'
  | 'modernizacion-apis'

export type ServiceIconKey =
  | 'bot'
  | 'server'
  | 'users'
  | 'code-2'
  | 'layout-template'
  | 'git-merge'

/**
 * Specialized engineering service metadata mapped to Lucide icons
 * and default deployment mode for the interactive diagnostic estimator.
 */
export interface ServiceDefinition {
  readonly slug: ServiceSlug
  readonly icon: ServiceIconKey
  readonly defaultDeployment: DeploymentMode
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
  },
  {
    slug: 'modernizacion-apis',
    icon: 'git-merge',
    defaultDeployment: 'on-premise',
    i18nKey: 'services.items.modernizacion-apis',
  },
] as const

export function getServiceBySlug(slug: string | undefined): ServiceDefinition | undefined {
  if (!slug) return undefined
  return SERVICES.find((service) => service.slug === slug)
}
