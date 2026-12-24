<script setup lang="ts">
import { Bot, Cpu, Database, Lock, MessageSquare, Users } from 'lucide-vue-next'

/**
 * Architectural diagram card displayed in the Hero right column.
 * Illustrates a private corporate AI agent orchestrating WhatsApp Business,
 * CRM, and ERP inside the client's own infrastructure with zero external leakage.
 */
const { t } = useI18n()

const integrationNodes = computed(() => [
  {
    key: 'whatsapp',
    icon: MessageSquare,
    title: t('landing.architectureCard.nodes.whatsapp.title'),
    description: t('landing.architectureCard.nodes.whatsapp.description'),
  },
  {
    key: 'crm',
    icon: Users,
    title: t('landing.architectureCard.nodes.crm.title'),
    description: t('landing.architectureCard.nodes.crm.description'),
  },
  {
    key: 'erp',
    icon: Database,
    title: t('landing.architectureCard.nodes.erp.title'),
    description: t('landing.architectureCard.nodes.erp.description'),
  },
])
</script>

<template>
  <div
    class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 dark:border-[#1E293B] dark:bg-[#111827] dark:shadow-[0_1px_2px_rgba(0,0,0,0.28)]"
  >
    <div
      class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]"
    >
      <div class="flex items-center gap-2">
        <span
          class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
          aria-hidden="true"
        >
          <Cpu class="h-3.5 w-3.5" :stroke-width="1.5" />
        </span>
        <p class="text-xs font-semibold text-[#0F172A] sm:text-sm dark:text-[#F8FAFC]">
          {{ t('landing.architectureCard.headerTitle') }}
        </p>
      </div>
      <UiBaseBadge variant="status" dot pulse>
        {{ t('landing.architectureCard.statusBadge') }}
      </UiBaseBadge>
    </div>

    <div
      class="mt-5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/65 p-4 dark:border-[#1E3A8A]/70 dark:bg-[rgba(30,58,138,0.22)]"
    >
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="flex items-start gap-3">
          <span
            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-[#FFFFFF] dark:bg-[#2563EB]"
            aria-hidden="true"
          >
            <Bot class="h-4 w-4" :stroke-width="1.5" />
          </span>
          <div>
            <p class="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {{ t('landing.architectureCard.agentNodeTitle') }}
            </p>
            <p class="mt-0.5 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
              {{ t('landing.architectureCard.agentNodeSubtitle') }}
            </p>
          </div>
        </div>
        <UiBaseBadge variant="accent" class="tabular-nums">
          {{ t('landing.architectureCard.agentNodePill') }}
        </UiBaseBadge>
      </div>
    </div>

    <!-- Desktop orthogonal SVG connectors branching to the 3 channel cards -->
    <div class="hidden sm:block" aria-hidden="true">
      <svg
        viewBox="0 0 600 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="block h-11 w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M300 0V22M100 22H500M100 22V44M300 22V44M500 22V44"
          class="stroke-[#CBD5E1] dark:stroke-[#334155]"
          stroke-width="1.5"
        />
        <path
          d="M300 0V22L100 22V44"
          class="animate-arch-flow stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M300 0V44"
          class="animate-arch-flow stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M300 0V22L500 22V44"
          class="animate-arch-flow stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <!-- Compact vertical stem on narrow mobile screens -->
    <div class="flex justify-center py-2 sm:hidden" aria-hidden="true">
      <span class="h-5 w-px bg-[#CBD5E1] dark:bg-[#334155]" />
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div
        v-for="node in integrationNodes"
        :key="node.key"
        class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#161F33] dark:hover:border-[#334155]"
      >
        <span
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#93C5FD]"
          aria-hidden="true"
        >
          <component :is="node.icon" class="h-4 w-4" :stroke-width="1.5" />
        </span>
        <p class="mt-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
          {{ node.title }}
        </p>
        <p class="mt-1 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
          {{ node.description }}
        </p>
      </div>
    </div>

    <div
      class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] px-3.5 py-2.5 dark:border-[#1E293B] dark:bg-[#0B1120]/70"
    >
      <div class="flex items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
        <Lock class="h-3.5 w-3.5 shrink-0 text-[#065F46] dark:text-[#6EE7B7]" :stroke-width="1.5" aria-hidden="true" />
        <span>{{ t('landing.architectureCard.footerLabel') }}</span>
      </div>
      <UiBaseBadge variant="status" class="tabular-nums">
        {{ t('landing.architectureCard.footerPill') }}
      </UiBaseBadge>
    </div>
  </div>
</template>
