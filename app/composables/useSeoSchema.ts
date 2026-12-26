import { BRAND } from '~/config/brand'

export type JsonLdNode = Record<string, unknown>

export interface SoftwareSchemaOptions {
  readonly key: string
  readonly name: string
  readonly description: string
  readonly applicationCategory: string
  readonly operatingSystem: string
  readonly url: string
  readonly softwareVersion: string
}

export interface ServiceSchemaOptions {
  readonly key: string
  readonly name: string
  readonly description: string
  readonly serviceType: string
  readonly url: string
}

/**
 * Injects a strongly keyed JSON-LD script block into <head>.
 */
export function useJsonLd(key: string, schema: MaybeRefOrGetter<JsonLdNode>): void {
  useHead(() => ({
    script: [
      {
        key: `jsonld-${key}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify(toValue(schema)),
      },
    ],
  }))
}

export function useOrganizationSchema(description: MaybeRefOrGetter<string>): void {
  const siteUrl = useSiteUrl()
  useJsonLd('organization', () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    url: siteUrl.value,
    logo: `${siteUrl.value}${BRAND.logoIcon}`,
    description: toValue(description),
    email: BRAND.emails.contact,
    sameAs: [BRAND.linkedinUrl],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: BRAND.emails.contact,
        availableLanguage: ['Spanish', 'English'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'technical support',
        email: BRAND.emails.support,
        availableLanguage: ['Spanish', 'English'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: BRAND.location.city,
      addressRegion: BRAND.location.state,
      addressCountry: BRAND.location.countryCode,
    },
  }))
}

export function useWebSiteSchema(
  description: MaybeRefOrGetter<string>,
  inLanguage: MaybeRefOrGetter<string>,
): void {
  const siteUrl = useSiteUrl()
  useJsonLd('website', () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND.name,
    url: siteUrl.value,
    description: toValue(description),
    inLanguage: toValue(inLanguage),
    publisher: {
      '@type': 'Organization',
      name: BRAND.name,
      url: siteUrl.value,
    },
  }))
}

export function useSoftwareApplicationSchema(
  options: MaybeRefOrGetter<SoftwareSchemaOptions>,
): void {
  const siteUrl = useSiteUrl()
  const initialKey = toValue(options).key
  useJsonLd(`software-${initialKey}`, () => {
    const value = toValue(options)
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: value.name,
      description: value.description,
      applicationCategory: value.applicationCategory,
      operatingSystem: value.operatingSystem,
      softwareVersion: value.softwareVersion,
      url: value.url,
      provider: {
        '@type': 'Organization',
        name: BRAND.name,
        url: siteUrl.value,
      },
    }
  })
}

export function useServiceSchema(options: MaybeRefOrGetter<ServiceSchemaOptions>): void {
  const siteUrl = useSiteUrl()
  const initialKey = toValue(options).key
  useJsonLd(`service-${initialKey}`, () => {
    const value = toValue(options)
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: value.name,
      description: value.description,
      serviceType: value.serviceType,
      url: value.url,
      provider: {
        '@type': 'Organization',
        name: BRAND.name,
        url: siteUrl.value,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Mexico',
      },
    }
  })
}

export interface AboutPageSchemaOptions {
  readonly name: string
  readonly description: string
  readonly url: string
  readonly inLanguage: string
}

export function useAboutPageSchema(options: MaybeRefOrGetter<AboutPageSchemaOptions>): void {
  const siteUrl = useSiteUrl()
  useJsonLd('about-page', () => {
    const value = toValue(options)
    return {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: value.name,
      description: value.description,
      url: value.url,
      inLanguage: value.inLanguage,
      mainEntity: {
        '@type': 'Organization',
        name: BRAND.name,
        url: siteUrl.value,
        logo: `${siteUrl.value}${BRAND.logoIcon}`,
        email: BRAND.emails.contact,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: BRAND.emails.contact,
            availableLanguage: ['Spanish', 'English'],
          },
          {
            '@type': 'ContactPoint',
            contactType: 'technical support',
            email: BRAND.emails.support,
            availableLanguage: ['Spanish', 'English'],
          },
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Tlaxiaco',
          addressRegion: BRAND.location.state,
          addressCountry: BRAND.location.countryCode,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Mexico',
        },
      },
    }
  })
}
