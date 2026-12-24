<template>
  <div class="divide-y" :style="{ borderColor: 'var(--border)' }">
    <div v-for="(item, index) in items" :key="index" class="py-1 border-theme" :class="index > 0 ? 'border-t' : ''">
      <button
        class="w-full flex items-center justify-between py-4 text-left font-semibold text-heading hover:text-accent transition-colors duration-200 focus:outline-none"
        @click="toggle(index)"
        :aria-expanded="openIndex === index"
      >
        <span>{{ item.question }}</span>
        <svg
          class="w-5 h-5 flex-shrink-0 ml-4 transition-transform duration-300"
          :class="openIndex === index ? 'rotate-180 text-accent' : 'text-muted'"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <Transition name="accordion">
        <div
          v-show="openIndex === index"
          class="pb-4 text-muted text-sm leading-relaxed whitespace-pre-line"
        >
          <span v-if="item.answerHtml" v-html="item.answerHtml"></span>
          <template v-else>{{ item.answer }}</template>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const openIndex = ref(null)

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}
.accordion-enter-to,
.accordion-leave-from {
  max-height: 900px;
  opacity: 1;
}
</style>
