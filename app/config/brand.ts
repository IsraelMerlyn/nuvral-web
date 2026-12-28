/**
 * Single source of truth for Nuvral corporate identity, official brand assets,
 * official corporate emails, contact channels, localization metadata, and
 * pending legal placeholders.
 *
 * Remaining fields tagged with [POR COMPLETAR / REVISION LEGAL] (legal entity,
 * RFC, fiscal address) must be confirmed by legal counsel before formal launch.
 */
export const BRAND = {
  name: 'Nuvral',
  legalBrandName: 'Nuvral Software',
  alternateName: 'Nuvral',
  organizationAlternateNames: ['Nuvral', 'Nuvral Software México'] as readonly string[],
  knowsAbout: [
    'Software Engineering',
    'Custom Mobile App Development',
    'Private AI Agents',
    'Offline-First Systems',
    'GovTech',
    'CFDI 4.0',
  ] as readonly string[],
  domain: 'nuvral.com.mx',
  // Official apex canonical URL (override via NUXT_PUBLIC_SITE_URL if needed).
  url: 'https://nuvral.com.mx',
  email: 'contacto@nuvral.com.mx',
  privacyEmail: 'contacto@nuvral.com.mx',
  emails: {
    contact: 'contacto@nuvral.com.mx',
    support: 'soporte@nuvral.com.mx',
    engineering: 'israelmerlyn@nuvral.com.mx',
    leadership: 'israelmerlyn@nuvral.com.mx',
  },
  legalEntity: '[POR COMPLETAR / REVISIÓN LEGAL — Razón Social de Nuvral]',
  rfc: '[POR COMPLETAR / REVISIÓN LEGAL — RFC]',
  fiscalAddress: '[POR COMPLETAR / REVISIÓN LEGAL — Domicilio Fiscal en Oaxaca, México]',
  // Official WhatsApp Business & commercial phone number (E.164 digits without '+').
  whatsappNumber: '529514940433',
  phoneDisplay: '951 494 0433',
  phoneInternational: '+52 951 494 0433',
  phoneSchema: '+52-951-494-0433',
  demoPath: '/diagnostico',
  linkedinUrl: 'https://www.linkedin.com/company/nuvral-mx',
  /**
   * Verified live public profiles for the Nuvral Software organization.
   * Add LinkedIn Company and Facebook page URLs here once published and live:
   * - 'https://www.linkedin.com/company/...'
   * - 'https://www.facebook.com/...'
   */
  sameAs: [] as readonly string[],
  founder: {
    name: 'Josué Israel Vásquez Martínez',
    alternateName: ['Israel Merlyn', 'IsraelMerlyn'] as readonly string[],
    email: 'israelmerlyn@nuvral.com.mx',
    githubUrl: 'https://github.com/IsraelMerlyn',
    portfolioUrl: 'https://portafolio-israelmerlyn.netlify.app/',
    // Populate once personal LinkedIn profile URL is finalized for public display.
    linkedinUrl: '',
    sameAs: [
      'https://github.com/IsraelMerlyn',
      'https://portafolio-israelmerlyn.netlify.app/',
    ] as readonly string[],
  },
  logoPath: '/brand/nuvral_icon_N.png',
  logoHorizontal: '/brand/nuvral_logo_horizontal.png',
  logoHorizontalWebp: '/brand/nuvral_logo_horizontal.webp',
  logoIcon: '/brand/nuvral_icon_N.png',
  logoIconWebp: '/brand/nuvral_icon_N.webp',
  logoDimensions: {
    icon: {
      width: 316,
      height: 193,
    },
  },
  location: {
    city: 'Tlaxiaco',
    state: 'Oaxaca',
    country: 'México',
    countryCode: 'MX',
    timezone: 'America/Mexico_City',
    timezoneLabel: 'CST',
  },
  copyrightYear: 2026,
  og: {
    width: 1200,
    height: 630,
    es: '/og-cover-es.png',
    en: '/og-cover-en.png',
  },
} as const

const MARKDOWN_LINK_RE = /^\[[^\]]*\]\(([^)]+)\)$/
const VALID_HOSTNAME_RE = /^[a-z0-9.-]+$/i

/**
 * Strictly sanitizes and validates a base site URL so malformed environment
 * variables (for example Markdown links like "[https://...](https://...)",
 * stray quotes, brackets, or invalid schemes) can never corrupt robots.txt,
 * canonical tags, hreflang links, or JSON-LD entity IDs.
 */
export function normalizeSiteUrl(value: string | undefined | null): string {
  const raw = typeof value === 'string' ? value.trim() : ''
  if (!raw) return BRAND.url

  // Strip accidental surrounding quotes, backticks, or angle brackets.
  let candidate = raw.replace(/^['"`<\s]+|['"`>\s]+$/g, '')

  // Extract real target URL if a Markdown link was pasted by mistake.
  const markdownMatch = candidate.match(MARKDOWN_LINK_RE)
  if (markdownMatch?.[1]) {
    candidate = markdownMatch[1].trim().replace(/^['"`<\s]+|['"`>\s]+$/g, '')
  }

  try {
    const parsed = new URL(candidate)
    const isSupportedProtocol = parsed.protocol === 'https:' || parsed.protocol === 'http:'
    const host = parsed.hostname
    const hasForbiddenChars = /[\[\]()\s]/.test(candidate)
    const isValidHost =
      host.length > 0 &&
      VALID_HOSTNAME_RE.test(host) &&
      (host.includes('.') || host === 'localhost')

    if (!isSupportedProtocol || hasForbiddenChars || !isValidHost) {
      throw new Error('Unsupported protocol or malformed hostname')
    }

    const cleanPath = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/+$/, '')
    return `${parsed.origin}${cleanPath}`
  } catch {
    console.warn(
      `[nuvral-seo] Invalid NUXT_PUBLIC_SITE_URL "${raw}". Falling back to ${BRAND.url}.`,
    )
    return BRAND.url
  }
}

/**
 * Builds an encoded WhatsApp Business deep link using the configured number.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`
}

/**
 * Builds a mailto link with encoded subject and body parameters.
 */
export function buildMailtoUrl(
  subject: string,
  body: string,
  recipient: string = BRAND.emails.contact,
): string {
  const params = new URLSearchParams({ subject, body })
  // Replace '+' from URLSearchParams with '%20' for consistent email client rendering.
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`
}
