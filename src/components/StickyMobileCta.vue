<template>
  <div
    class="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/15 bg-[#1a1a1a]/95 backdrop-blur-md px-4 py-3"
    role="region"
    aria-label="Ver o e-book na Amazon"
  >
    <a
      :href="AMAZON_URL"
      target="_blank"
      rel="noopener noreferrer"
      class="flex items-center justify-center w-full min-h-[44px] px-4 py-3 rounded-lg bg-brand-secondary text-black font-bold text-base leading-snug text-center hover:bg-brand-secondary-dark transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {{ CTA_LABEL }}
    </a>
  </div>
</template>

<script setup>
import { AMAZON_URL, CTA_LABEL } from '../data/product.js'
</script>
