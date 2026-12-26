import { BRAND, normalizeSiteUrl } from '~/config/brand'

/**
 * Returns the active canonical base URL (without trailing slash),
 * sourced from runtimeConfig.public.siteUrl (NUXT_PUBLIC_SITE_URL)
 * with BRAND.url as fallback.
 */
export function useSiteUrl(): ComputedRef<string> {
  const config = useRuntimeConfig()
  return computed(() =>
    normalizeSiteUrl(typeof config.public.siteUrl === 'string' ? config.public.siteUrl : BRAND.url),
  )
}
