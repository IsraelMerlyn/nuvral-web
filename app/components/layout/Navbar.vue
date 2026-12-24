<script setup lang="ts">
import { ArrowRight, Menu, X } from 'lucide-vue-next'

/**
 * Sticky global navigation bar with unified links across every route and a
 * native <dialog> slide-over drawer for mobile viewports (no manual body scroll lock).
 */
interface NavItem {
  readonly key: string
  readonly label: string
  readonly to: string
  readonly active: boolean
}

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const drawerRef = ref<HTMLDialogElement | null>(null)
const isDrawerOpen = ref(false)

const normalizedPath = computed(() => route.path.replace(/\/+$/, '') || '/')
const homePath = computed(() => localePath('/'))
const solutionsPath = computed(() => localePath('/soluciones'))
const caseStudiesPath = computed(() => localePath('/casos-de-exito'))
const diagnosticPath = computed(() => localePath('/diagnostico'))

const isHome = computed(() => {
  const target = homePath.value.replace(/\/+$/, '') || '/'
  return normalizedPath.value === target
})

const isSolutions = computed(() => normalizedPath.value.startsWith(solutionsPath.value))
const isCaseStudies = computed(() => normalizedPath.value.startsWith(caseStudiesPath.value))

const navItems = computed<NavItem[]>(() => [
  {
    key: 'products',
    label: t('nav.products'),
    to: isHome.value ? '#productos' : solutionsPath.value,
    active: isSolutions.value,
  },
  {
    key: 'services',
    label: t('nav.services'),
    to: isHome.value ? '#servicios' : `${homePath.value}#servicios`,
    active: false,
  },
  {
    key: 'clients',
    label: t('nav.clients'),
    to: isHome.value ? '#clientes' : `${homePath.value}#clientes`,
    active: false,
  },
  {
    key: 'caseStudies',
    label: t('nav.caseStudies'),
    to: isHome.value ? '#casos' : caseStudiesPath.value,
    active: isCaseStudies.value,
  },
  {
    key: 'technologies',
    label: t('nav.technologies'),
    to: isHome.value ? '#tecnologias' : `${homePath.value}#tecnologias`,
    active: false,
  },
])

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
        class="hidden items-center gap-1 lg:flex"
        :aria-label="t('common.mainNavigation')"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.key"
          :to="item.to"
          class="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          :class="
            item.active
              ? 'bg-[#EFF6FF] text-[#1E3A8A] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]'
              : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#161F33] dark:hover:text-[#F8FAFC]'
          "
          :aria-current="item.active ? 'page' : undefined"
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
              class="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
              :class="
                item.active
                  ? 'bg-[#EFF6FF] text-[#1E3A8A] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]'
                  : 'text-[#0F172A] hover:bg-[#F1F5F9] dark:text-[#F8FAFC] dark:hover:bg-[#161F33]'
              "
              :aria-current="item.active ? 'page' : undefined"
              @click="closeDrawer"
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
