<template>
  <div class="inline-flex flex-col gap-2" :class="alignClass">
    <a
      :href="AMAZON_URL"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg font-bold text-base leading-snug text-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
      :class="variantClass"
    >
      {{ CTA_LABEL }}
    </a>
    <p
      v-if="showNote"
      class="text-sm leading-relaxed max-w-md"
      :class="noteClass"
    >
      {{ CTA_NOTE }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { AMAZON_URL, CTA_LABEL, CTA_NOTE } from '../data/product.js'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  showNote: {
    type: Boolean,
    default: true,
  },
  align: {
    type: String,
    default: 'start',
  },
})

const variantClass = computed(() => {
  if (props.variant === 'light') {
    return 'bg-white text-black hover:bg-gray-100 shadow-xl'
  }
  return 'bg-brand-secondary text-black hover:bg-brand-secondary-dark shadow-lg'
})

const noteClass = computed(() => {
  if (props.variant === 'light') return 'text-white/85'
  return 'text-[#C8C8C8]'
})

const alignClass = computed(() => {
  if (props.align === 'center') return 'items-center text-center'
  if (props.align === 'responsive') return 'items-center lg:items-start text-center lg:text-left'
  return 'items-start text-left'
})
</script>
