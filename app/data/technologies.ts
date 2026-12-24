import type { DeploymentMode } from '~/data/products'

export type TechPillarId = 'backend-ai' | 'web-frontend' | 'desktop-mobile' | 'data-infra'
export type TechIconKey = 'cpu' | 'globe' | 'smartphone' | 'database'
export type DeploymentIconKey = 'cloud' | 'server' | 'hard-drive'

export interface TechPillarItem {
  readonly label?: string
  readonly i18nKey?: string
}

export interface TechPillarDefinition {
  readonly id: TechPillarId
  readonly icon: TechIconKey
  readonly i18nKey: string
  readonly items: readonly TechPillarItem[]
}

export interface DeploymentOptionDefinition {
  readonly id: DeploymentMode
  readonly icon: DeploymentIconKey
  readonly i18nKey: string
}

export interface OnboardingStepDefinition {
  readonly number: '01' | '02' | '03'
  readonly i18nKey: string
}

export const TECH_PILLARS: readonly TechPillarDefinition[] = [
  {
    id: 'backend-ai',
    icon: 'cpu',
    i18nKey: 'technologies.pillars.backend-ai',
    items: [
      { i18nKey: 'technologies.tags.onPremAi' },
      { label: 'Java · Spring Boot' },
      { label: 'Python' },
      { label: 'Spring AI' },
      { label: 'Ollama' },
    ],
  },
  {
    id: 'web-frontend',
    icon: 'globe',
    i18nKey: 'technologies.pillars.web-frontend',
    items: [
      { label: 'Nuxt' },
      { label: 'Next.js' },
      { label: 'Angular' },
      { label: 'TypeScript' },
      { label: 'Tailwind CSS' },
    ],
  },
  {
    id: 'desktop-mobile',
    icon: 'smartphone',
    i18nKey: 'technologies.pillars.desktop-mobile',
    items: [
      { label: 'Flutter Desktop' },
      { label: 'Kotlin' },
      { label: 'Jetpack Compose' },
      { i18nKey: 'technologies.tags.nativeIos' },
      { label: 'Offline-First' },
    ],
  },
  {
    id: 'data-infra',
    icon: 'database',
    i18nKey: 'technologies.pillars.data-infra',
    items: [
      { label: 'PostgreSQL' },
      { label: 'SQLite / Room / Drift' },
      { label: 'Docker' },
      { label: 'Linux Server' },
    ],
  },
] as const

export const DEPLOYMENT_OPTIONS: readonly DeploymentOptionDefinition[] = [
  {
    id: 'saas',
    icon: 'cloud',
    i18nKey: 'technologies.deployments.saas',
  },
  {
    id: 'on-premise',
    icon: 'server',
    i18nKey: 'technologies.deployments.on-premise',
  },
  {
    id: 'offline',
    icon: 'hard-drive',
    i18nKey: 'technologies.deployments.offline',
  },
] as const

export const ONBOARDING_STEPS: readonly OnboardingStepDefinition[] = [
  { number: '01', i18nKey: 'technologies.onboarding.step1' },
  { number: '02', i18nKey: 'technologies.onboarding.step2' },
  { number: '03', i18nKey: 'technologies.onboarding.step3' },
] as const
