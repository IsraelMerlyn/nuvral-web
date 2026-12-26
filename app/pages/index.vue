<script setup lang="ts">
/**
 * Corporate landing page (/) & (/en).
 * Overrides the default nuxt-seo-utils titleTemplate strictly on this route
 * so the home <title> renders "Nuvral | ..." with zero duplicate suffix.
 */
const { locale, t } = useI18n()
const siteUrl = useSiteUrl()

useHead({
  titleTemplate: '%s',
})

useSeoMeta({
  title: () => t('seo.homeTitle'),
  description: () => t('seo.homeDescription'),
  ogTitle: () => t('seo.homeTitle'),
  ogDescription: () => t('seo.homeDescription'),
  twitterTitle: () => t('seo.homeTitle'),
  twitterDescription: () => t('seo.homeDescription'),
})

useOrganizationSchema(() => t('seo.homeDescription'))
useWebSiteSchema(
  () => t('seo.homeDescription'),
  () => (locale.value === 'en' ? 'en' : 'es-MX'),
)
useSoftwareApplicationSchema(() => ({
  key: 'predicops',
  name: 'PREDICOPS',
  description: t('products.items.predicops.shortDescription'),
  applicationCategory: 'GovernmentApplication',
  operatingSystem: 'Linux, Web',
  softwareVersion: 'v2.4',
  url: `${siteUrl.value}/soluciones?producto=predicops`,
}))
useServiceSchema(() => ({
  key: 'private-ai-engineering',
  name: t('services.items.agentes-ia.title'),
  description: t('services.items.agentes-ia.description'),
  serviceType: 'Software Engineering and Private AI Integration',
  url: `${siteUrl.value}/diagnostico`,
}))
useServiceSchema(() => ({
  key: 'custom-mobile-apps',
  name: t('services.items.apps-moviles.title'),
  description: t('services.items.apps-moviles.description'),
  serviceType: 'Custom Mobile Application Development (Android, iOS, Flutter)',
  url: `${siteUrl.value}/diagnostico?servicio=apps-moviles`,
}))
useServiceSchema(() => ({
  key: 'b2b-websites-turnkey',
  name: t('services.items.sitios-b2b.title'),
  description: t('services.items.sitios-b2b.description'),
  serviceType: 'Turnkey B2B Website, Domain (.mx) and Technical SEO',
  url: `${siteUrl.value}/diagnostico?servicio=sitios-b2b`,
}))
</script>

<template>
  <div>
    <LandingHeroSection />
    <LandingClientsSection />
    <LandingProductsSection />
    <LandingServicesSection />
    <LandingCaseStudiesSection />
    <LandingTechStackSection />
    <LandingDeploymentsSection />
    <LandingCtaSection />
  </div>
</template>
