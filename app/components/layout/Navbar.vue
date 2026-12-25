<script setup lang="ts">
import { ArrowRight, Menu, X } from 'lucide-vue-next'

/**
 * Sticky global navigation bar with dual active-state detection:
 * - On the landing page (/ or /en), a native IntersectionObserver tracks visible
 *   anchored sections without heavy scroll listeners and clears state at Hero top.
 * - On subpages (/soluciones, /casos-de-exito), the matching route stays active.
 */
const SECTION_IDS = ['clientes', 'productos', 'servicios', 'casos', 'tecnologias'] as const
type LandingSectionId = (typeof SECTION_IDS)[number]

interface NavItem {
  readonly key: string
  readonly label: string
  readonly to: string
  readonly sectionId: LandingSectionId | null
  readonly active: boolean
  readonly ariaCurrent: 'page' | 'location' | undefined
}

const { locale, t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const drawerRef = ref<HTMLDialogElement | null>(null)
const isDrawerOpen = ref(false)
const activeSectionId = ref<LandingSectionId | null>(null)

let sectionObserver: IntersectionObserver | null = null
let idleHandle: number | null = null
let fallbackTimer: ReturnType<typeof setTimeout> | null = null
const visibleSections = new Set<LandingSectionId>()
let clickLockUntil = 0

function cancelDeferredObserverSetup(): void {
  if (!import.meta.client) return
  if (idleHandle !== null && 'cancelIdleCallback' in window) {
    window.cancelIdleCallback(idleHandle)
    idleHandle = null
  }
  if (fallbackTimer !== null) {
    clearTimeout(fallbackTimer)
    fallbackTimer = null
  }
}

function scheduleSectionObserver(): void {
  if (!import.meta.client) return
  cancelDeferredObserverSetup()
  if ('requestIdleCallback' in window) {
    idleHandle = window.requestIdleCallback(() => {
      idleHandle = null
      setupSectionObserver()
    }, { timeout: 600 })
  } else {
    fallbackTimer = setTimeout(() => {
      fallbackTimer = null
      setupSectionObserver()
    }, 120)
  }
}

const normalizedPath = computed(() => route.path.replace(/\/+$/, '') || '/')
const homePath = computed(() => localePath('/'))
const solutionsPath = computed(() => localePath('/soluciones'))
const caseStudiesPath = computed(() => localePath('/casos-de-exito'))
const aboutPath = computed(() => localePath('/nosotros'))
const diagnosticPath = computed(() => localePath('/diagnostico'))

const isHome = computed(() => {
  const target = homePath.value.replace(/\/+$/, '') || '/'
  return normalizedPath.value === target
})

const isSolutions = computed(() => normalizedPath.value.startsWith(solutionsPath.value))
const isCaseStudies = computed(() => normalizedPath.value.startsWith(caseStudiesPath.value))
const isAbout = computed(() => normalizedPath.value.startsWith(aboutPath.value))

const navItems = computed<NavItem[]>(() => {
  const entries: Array<{
    key: string
    label: string
    to: string
    sectionId: LandingSectionId | null
    routeActive: boolean
  }> = [
    {
      key: 'products',
      label: t('nav.products'),
      to: isHome.value ? '#productos' : solutionsPath.value,
      sectionId: 'productos',
      routeActive: isSolutions.value,
    },
    {
      key: 'services',
      label: t('nav.services'),
      to: isHome.value ? '#servicios' : `${homePath.value}#servicios`,
      sectionId: 'servicios',
      routeActive: false,
    },
    {
      key: 'clients',
      label: t('nav.clients'),
      to: isHome.value ? '#clientes' : `${homePath.value}#clientes`,
      sectionId: 'clientes',
      routeActive: false,
    },
    {
      key: 'caseStudies',
      label: t('nav.caseStudies'),
      to: isHome.value ? '#casos' : caseStudiesPath.value,
      sectionId: 'casos',
      routeActive: isCaseStudies.value,
    },
    {
      key: 'technologies',
      label: t('nav.technologies'),
      to: isHome.value ? '#tecnologias' : `${homePath.value}#tecnologias`,
      sectionId: 'tecnologias',
      routeActive: false,
    },
    {
      key: 'about',
      label: t('nav.about'),
      to: aboutPath.value,
      sectionId: null,
      routeActive: isAbout.value,
    },
  ]

  return entries.map((entry) => {
    const isAnchorActive =
      isHome.value && entry.sectionId !== null && activeSectionId.value === entry.sectionId
    const isRouteActive = (!isHome.value || entry.sectionId === null) && entry.routeActive
    return {
      key: entry.key,
      label: entry.label,
      to: entry.to,
      sectionId: entry.sectionId,
      active: isAnchorActive || isRouteActive,
      ariaCurrent: isRouteActive ? 'page' : isAnchorActive ? 'location' : undefined,
    }
  })
})

function disconnectObserver(): void {
  if (sectionObserver) {
    sectionObserver.disconnect()
    sectionObserver = null
  }
  visibleSections.clear()
}

function setupSectionObserver(): void {
  if (!import.meta.client) return
  disconnectObserver()

  if (!isHome.value) {
    activeSectionId.value = null
    return
  }

  sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = entry.target.id as LandingSectionId
        if (!SECTION_IDS.includes(id)) continue
        if (entry.isIntersecting) {
          visibleSections.add(id)
        } else {
          visibleSections.delete(id)
        }
      }

      if (Date.now() < clickLockUntil) return

      if (visibleSections.size === 0) {
        activeSectionId.value = null
        return
      }

      const firstVisible = SECTION_IDS.find((id) => visibleSections.has(id)) ?? null
      activeSectionId.value = firstVisible
    },
    {
      rootMargin: '-20% 0px -55% 0px',
      threshold: 0,
    },
  )

  for (const id of SECTION_IDS) {
    const element = document.getElementById(id)
    if (element) {
      sectionObserver.observe(element)
    }
  }
}

function onNavItemClick(item: NavItem, closeMobileDrawer: boolean = false): void {
  if (isHome.value && item.sectionId !== null) {
    activeSectionId.value = item.sectionId
    clickLockUntil = Date.now() + 700
  }
  if (closeMobileDrawer) {
    closeDrawer()
  }
}

function openDrawer(): void {
  const dialog = drawerRef.value
  if (!dialog || dialog.open) return
  dialog.showModal()
  isDrawerOpen.value = true
}

function closeDrawer(): void {
  const dialog = drawerRef.value
  if (!dialog || !dialog.open) return
  dialog.close()
}

function onDrawerClose(): void {
  isDrawerOpen.value = false
}

function onDrawerBackdropClick(event: MouseEvent): void {
  // Click directly on the full-viewport <dialog> outside the sheet dismisses the drawer.
  if (event.target === drawerRef.value) {
    closeDrawer()
  }
}

onMounted(() => {
  scheduleSectionObserver()
})

onUnmounted(() => {
  cancelDeferredObserverSetup()
  disconnectObserver()
})

watch(
  [() => route.path, locale],
  () => {
    void nextTick(scheduleSectionObserver)
  },
)

watch(
  () => route.fullPath,
  () => {
    closeDrawer()
  },
)
</script>

<template>
  <header
    class="no-print sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]/88 backdrop-blur-md dark:border-[#1E293B] dark:bg-[#0B1120]/88"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <NuxtLink
        :to="homePath"
        class="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
      >
        <LayoutBrandLogo priority />
      </NuxtLink>

      <nav
        class="hidden items-center gap-0.5 lg:flex xl:gap-1"
        :aria-label="t('common.mainNavigation')"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.key"
          :to="item.to"
          class="relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm transition-colors xl:px-3 after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-[2px] after:origin-center after:rounded-full after:bg-[#1D4ED8] after:transition-transform after:duration-200 xl:after:inset-x-3 dark:after:bg-[#60A5FA]"
          :class="
            item.active
              ? 'font-semibold text-[#1D4ED8] after:scale-x-100 dark:text-[#93C5FD]'
              : 'font-medium text-[#475569] after:scale-x-0 hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#161F33] dark:hover:text-[#F8FAFC]'
          "
          :aria-current="item.ariaCurrent"
          @click="onNavItemClick(item)"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="hidden items-center gap-2.5 lg:flex">
        <UiLocaleSwitcher />
        <UiThemeToggle />
        <NuxtLink
          :to="diagnosticPath"
          class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_1px_2px_rgba(15,23,42,0.08)] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
        >
          <span>{{ t('nav.cta') }}</span>
          <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" aria-hidden="true" />
        </NuxtLink>
      </div>

      <div class="flex items-center gap-2 lg:hidden">
        <UiThemeToggle />
        <button
          type="button"
          class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-[#334155]"
          :aria-label="t('common.openMenu')"
          :aria-expanded="isDrawerOpen"
          aria-controls="mobile-nav-drawer"
          @click="openDrawer"
        >
          <Menu class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <dialog
      id="mobile-nav-drawer"
      ref="drawerRef"
      class="nav-drawer m-0 ml-auto h-dvh max-h-none w-full max-w-xs border-l border-[#E2E8F0] bg-[#FFFFFF] p-0 text-[#0F172A] shadow-xl dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC]"
      :aria-label="t('common.mobileNavigation')"
      @close="onDrawerClose"
      @click="onDrawerBackdropClick"
    >
      <div class="flex h-full flex-col justify-between p-5">
        <div>
          <div class="flex items-center justify-between border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
            <LayoutBrandLogo size="sm" />
            <button
              type="button"
              autofocus
              class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors hover:text-[#0F172A] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              :aria-label="t('common.closeMenu')"
              @click="closeDrawer"
            >
              <X class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </button>
          </div>

          <nav class="mt-5 flex flex-col gap-1" :aria-label="t('common.mobileNavigation')">
            <NuxtLink
              v-for="item in navItems"
              :key="`mobile-${item.key}`"
              :to="item.to"
              class="rounded-r-lg border-l-2 px-3 py-2.5 text-sm transition-colors"
              :class="
                item.active
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] font-semibold text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]'
                  : 'border-transparent font-medium text-[#0F172A] hover:bg-[#F1F5F9] dark:text-[#F8FAFC] dark:hover:bg-[#161F33]'
              "
              :aria-current="item.ariaCurrent"
              @click="onNavItemClick(item, true)"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>
        </div>

        <div class="space-y-3 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              {{ t('common.languageSwitcherLabel') }}
            </span>
            <UiLocaleSwitcher />
          </div>
          <NuxtLink
            :to="diagnosticPath"
            class="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
            @click="closeDrawer"
          >
            <span>{{ t('nav.cta') }}</span>
            <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
          </NuxtLink>
        </div>
      </div>
    </dialog>
  </header>
</template>

<style scoped>
.nav-drawer {
  inset: 0 0 0 auto;
}
</style>
