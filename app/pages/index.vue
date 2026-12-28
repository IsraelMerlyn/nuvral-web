<script setup lang="ts">
/**
 * Corporate landing page (/) & (/en).
 * Overrides the default nuxt-seo-utils titleTemplate strictly on this route
 * so the home <title> renders "Nuvral | ..." with zero duplicate suffix.
 */
const { t } = useI18n()
const localePath = useLocalePath()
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

useSoftwareApplicationSchema(() => ({
  key: 'predicops',
  name: 'Predicops by Nuvral Software',
  description: t('products.items.predicops.shortDescription'),
  applicationCategory: 'GovernmentApplication',
  operatingSystem: 'Linux, Web',
  softwareVersion: 'v2.4',
  url: `${siteUrl.value}${localePath('/soluciones')}?producto=predicops`,
}))
useServiceSchema(() => ({
  key: 'whatsapp-ai-automation',
  name: t('services.items.whatsapp-ia.title'),
  description: t('services.items.whatsapp-ia.description'),
  serviceType: 'WhatsApp Business Automation and 24/7 Private AI Agents',
  url: `${siteUrl.value}${localePath('/diagnostico')}?servicio=whatsapp-ia`,
}))
useServiceSchema(() => ({
  key: 'b2b-websites-turnkey',
  name: t('services.items.sitios-b2b.title'),
  description: t('services.items.sitios-b2b.description'),
  serviceType: 'Turnkey B2B Website, Domain & Hosting (Neubox) and Technical SEO',
  url: `${siteUrl.value}${localePath('/diagnostico')}?servicio=sitios-b2b`,
}))
useServiceSchema(() => ({
  key: 'local-seo-google-maps',
  name: t('services.items.seo-local.title'),
  description: t('services.items.seo-local.description'),
  serviceType: 'Google Maps Optimization and Local SEO',
  url: `${siteUrl.value}${localePath('/diagnostico')}?servicio=seo-local`,
}))
useServiceSchema(() => ({
  key: 'custom-software-mobile-apps',
  name: t('services.items.software-apps-medida.title'),
  description: t('services.items.software-apps-medida.description'),
  serviceType: 'Custom Mobile App and Enterprise Software Engineering (Online & Offline-First)',
  url: `${siteUrl.value}${localePath('/diagnostico')}?servicio=software-apps-medida`,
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
