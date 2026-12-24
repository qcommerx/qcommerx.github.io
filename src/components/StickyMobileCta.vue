<template>
  <div
    class="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-theme px-4 py-3"
    :style="{ backgroundColor: 'var(--nav-bg)', backdropFilter: 'blur(10px)' }"
    role="region"
    aria-label="Ver o e-book na Amazon"
  >
    <a
      :href="AMAZON_URL"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-cta flex items-center justify-center w-full min-h-[44px] px-4 py-3 rounded-lg font-bold text-base leading-snug text-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      :style="{ outlineColor: 'var(--focus)' }"
    >
      {{ CTA_LABEL }}
    </a>
  </div>
</template>

<script setup>
import { AMAZON_URL, CTA_LABEL } from '../data/product.js'
</script>
