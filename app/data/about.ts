export type AboutValueIconKey =
  | 'shield-check'
  | 'check-circle-2'
  | 'users'
  | 'message-square'

export interface AboutValueDefinition {
  readonly id: string
  readonly icon: AboutValueIconKey
  readonly i18nKey: string
}

export interface MethodologyPhaseDefinition {
  readonly number: '01' | '02' | '03' | '04'
  readonly id: string
  readonly i18nKey: string
}

export interface RemoteIndicatorDefinition {
  readonly id: string
  readonly value?: string
  readonly valueKey?: string
  readonly labelKey: string
}

/**
 * Structural definitions for the /nosotros institutional page:
 * engineering values, Agile + QA methodology phases, and Remote-First indicators.
 */
export const ABOUT_VALUES: readonly AboutValueDefinition[] = [
  {
    id: 'sovereignty',
    icon: 'shield-check',
    i18nKey: 'about.values.items.sovereignty',
  },
  {
    id: 'quality',
    icon: 'check-circle-2',
    i18nKey: 'about.values.items.quality',
  },
  {
    id: 'user-focus',
    icon: 'users',
    i18nKey: 'about.values.items.user-focus',
  },
  {
    id: 'transparency',
    icon: 'message-square',
    i18nKey: 'about.values.items.transparency',
  },
] as const

export const METHODOLOGY_PHASES: readonly MethodologyPhaseDefinition[] = [
  {
    number: '01',
    id: 'discovery',
    i18nKey: 'about.methodology.phases.discovery',
  },
  {
    number: '02',
    id: 'sprints',
    i18nKey: 'about.methodology.phases.sprints',
  },
  {
    number: '03',
    id: 'qa',
    i18nKey: 'about.methodology.phases.qa',
  },
  {
    number: '04',
    id: 'deployment',
    i18nKey: 'about.methodology.phases.deployment',
  },
] as const

export const REMOTE_INDICATORS: readonly RemoteIndicatorDefinition[] = [
  {
    id: 'remote',
    value: '100%',
    labelKey: 'about.remote.indicators.remote',
  },
  {
    id: 'timezone',
    value: 'CST',
    labelKey: 'about.remote.indicators.timezone',
  },
  {
    id: 'coverage',
    valueKey: 'about.remote.indicators.coverageValue',
    labelKey: 'about.remote.indicators.coverage',
  },
] as const
