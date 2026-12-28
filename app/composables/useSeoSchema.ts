import { BRAND } from '~/config/brand'

export type JsonLdNode = Record<string, unknown>

export interface GlobalEntityGraphOptions {
  readonly description: string
  readonly inLanguage: string
  readonly founderJobTitle: string
  readonly founderUrl: string
}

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

export interface AboutPageSchemaOptions {
  readonly name: string
  readonly description: string
  readonly url: string
  readonly inLanguage: string
}

function filterValidUrls(urls: readonly string[]): string[] {
  return urls
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && /^https?:\/\//i.test(item))
}

/**
 * Injects a strongly keyed JSON-LD script block into <head>.
 */
export function useJsonLd(key: string, schema: MaybeRefOrGetter<JsonLdNode>): void {
  useHead(() => ({
    script: [
      {
        key,
        type: 'application/ld+json',
        innerHTML: JSON.stringify(toValue(schema)),
      },
    ],
  }))
}

/**
 * Injects the single global Schema.org @graph (Organization, Person #founder, WebSite)
 * keyed as `nuvral-schema-graph` so entity nodes are never duplicated across views.
 */
export function useGlobalEntityGraphSchema(
  options: MaybeRefOrGetter<GlobalEntityGraphOptions>,
): void {
  const siteUrl = useSiteUrl()

  useJsonLd('nuvral-schema-graph', () => {
    const value = toValue(options)
    const base = siteUrl.value
    const organizationId = `${base}/#organization`
    const founderId = `${base}/#founder`
    const websiteId = `${base}/#website`

    const orgSameAs = filterValidUrls(BRAND.sameAs)
    const founderSameAs = filterValidUrls([
      ...BRAND.founder.sameAs,
      ...(BRAND.founder.linkedinUrl ? [BRAND.founder.linkedinUrl] : []),
    ])

    const organizationNode: JsonLdNode = {
      '@type': 'Organization',
      '@id': organizationId,
      name: BRAND.legalBrandName,
      alternateName: [...BRAND.organizationAlternateNames],
      url: base,
      logo: {
        '@type': 'ImageObject',
        url: `${base}${BRAND.logoPath}`,
        width: BRAND.logoDimensions.icon.width,
        height: BRAND.logoDimensions.icon.height,
      },
      description: value.description,
      email: BRAND.emails.contact,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: BRAND.phoneSchema,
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
      founder: {
        '@id': founderId,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: BRAND.location.city,
        addressRegion: BRAND.location.state,
        addressCountry: BRAND.location.countryCode,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Mexico',
      },
      knowsAbout: [...BRAND.knowsAbout],
      ...(orgSameAs.length > 0 ? { sameAs: orgSameAs } : {}),
    }

    const founderNode: JsonLdNode = {
      '@type': 'Person',
      '@id': founderId,
      name: BRAND.founder.name,
      alternateName: [...BRAND.founder.alternateName],
      jobTitle: value.founderJobTitle,
      url: value.founderUrl,
      worksFor: {
        '@id': organizationId,
      },
      ...(founderSameAs.length > 0 ? { sameAs: founderSameAs } : {}),
    }

    const websiteNode: JsonLdNode = {
      '@type': 'WebSite',
      '@id': websiteId,
      url: base,
      name: BRAND.legalBrandName,
      alternateName: BRAND.alternateName,
      description: value.description,
      inLanguage: value.inLanguage,
      publisher: {
        '@id': organizationId,
      },
    }

    return {
      '@context': 'https://schema.org',
      '@graph': [organizationNode, founderNode, websiteNode],
    }
  })
}

export function useSoftwareApplicationSchema(
  options: MaybeRefOrGetter<SoftwareSchemaOptions>,
): void {
  const siteUrl = useSiteUrl()
  const initialKey = toValue(options).key

  useJsonLd(`jsonld-software-${initialKey}`, () => {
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
        '@id': `${siteUrl.value}/#organization`,
      },
    }
  })
}

export function useServiceSchema(options: MaybeRefOrGetter<ServiceSchemaOptions>): void {
  const siteUrl = useSiteUrl()
  const initialKey = toValue(options).key

  useJsonLd(`jsonld-service-${initialKey}`, () => {
    const value = toValue(options)
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: value.name,
      description: value.description,
      serviceType: value.serviceType,
      url: value.url,
      provider: {
        '@id': `${siteUrl.value}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Mexico',
      },
    }
  })
}

export function useAboutPageSchema(options: MaybeRefOrGetter<AboutPageSchemaOptions>): void {
  const siteUrl = useSiteUrl()

  useJsonLd('jsonld-about-page', () => {
    const value = toValue(options)
    return {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${value.url}#aboutpage`,
      name: value.name,
      description: value.description,
      url: value.url,
      inLanguage: value.inLanguage,
      isPartOf: {
        '@id': `${siteUrl.value}/#website`,
      },
      mainEntity: {
        '@id': `${siteUrl.value}/#organization`,
      },
      about: {
        '@id': `${siteUrl.value}/#founder`,
      },
    }
  })
}
