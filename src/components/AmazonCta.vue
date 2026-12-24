<template>
  <div class="inline-flex flex-col gap-2" :class="alignClass">
    <a
      :href="AMAZON_URL"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-cta inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg font-bold text-base leading-snug text-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      :style="{ outlineColor: 'var(--focus)' }"
    >
      {{ CTA_LABEL }}
    </a>
    <p
      v-if="showNote"
      class="text-sm leading-relaxed max-w-md"
      :class="noteOnStrip ? 'text-[var(--strip-body)]' : 'text-muted'"
    >
      {{ CTA_NOTE }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { AMAZON_URL, CTA_LABEL, CTA_NOTE } from '../data/product.js'

const props = defineProps({
  showNote: {
    type: Boolean,
    default: true,
  },
  align: {
    type: String,
    default: 'start',
  },
  noteOnStrip: {
    type: Boolean,
    default: false,
  },
})

const alignClass = computed(() => {
  if (props.align === 'center') return 'items-center text-center'
  if (props.align === 'responsive') return 'items-center lg:items-start text-center lg:text-left'
  return 'items-start text-left'
})
</script>
