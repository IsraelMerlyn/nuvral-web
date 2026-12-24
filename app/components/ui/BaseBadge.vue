<script setup lang="ts">
/**
 * Hairline Editorial Crisp badge component with accessible Light/Dark contrast.
 */
interface BaseBadgeProps {
  variant?: 'accent' | 'status' | 'neutral'
  dot?: boolean
  pulse?: boolean
}

const props = withDefaults(defineProps<BaseBadgeProps>(), {
  variant: 'accent',
  dot: false,
  pulse: false,
})

const containerClasses = computed(() => {
  switch (props.variant) {
    case 'status':
      return 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0] dark:bg-[rgba(6,95,70,0.25)] dark:text-[#6EE7B7] dark:border-[#065F46]/60'
    case 'neutral':
      return 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0] dark:bg-[#161F33] dark:text-[#94A3B8] dark:border-[#1E293B]'
    case 'accent':
    default:
      return 'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD] dark:border-[#1E3A8A]/70'
  }
})

const dotClasses = computed(() => {
  switch (props.variant) {
    case 'status':
      return 'bg-[#059669] dark:bg-[#34D399]'
    case 'neutral':
      return 'bg-[#64748B] dark:bg-[#94A3B8]'
    case 'accent':
    default:
      return 'bg-[#1D4ED8] dark:bg-[#60A5FA]'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-5 whitespace-nowrap"
    :class="containerClasses"
  >
    <span
      v-if="dot"
      class="h-1.5 w-1.5 shrink-0 rounded-full"
      :class="[dotClasses, { 'animate-status-pulse': pulse }]"
      aria-hidden="true"
    />
    <slot />
  </span>
</template>
