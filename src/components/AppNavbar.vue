<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3"
    :class="scrolled ? 'shadow-lg border-b border-theme' : ''"
    :style="scrolled ? { backgroundColor: 'var(--nav-bg)', backdropFilter: 'blur(10px)' } : undefined"
  >
    <div class="container mx-auto px-4 flex items-center justify-between gap-4">
      <RouterLink to="/" class="flex items-center">
        <img
          :src="isDark ? '/assets/img/logo-inverse.svg' : '/assets/img/logo.svg'"
          width="180"
          height="55"
          alt="QCommerx"
          class="h-12 w-auto"
        />
      </RouterLink>

      <ul class="hidden md:flex items-center gap-8">
        <li>
          <RouterLink
            to="/"
            class="font-semibold transition-colors duration-200"
            :class="$route.path === '/' ? 'text-accent' : 'text-heading hover:text-accent'"
          >
            Home
          </RouterLink>
        </li>
        <li>
          <RouterLink
            to="/faq"
            class="font-semibold transition-colors duration-200"
            :class="$route.path === '/faq' ? 'text-accent' : 'text-heading hover:text-accent'"
          >
            FAQ
          </RouterLink>
        </li>
        <li>
          <button
            type="button"
            class="theme-toggle"
            :aria-pressed="isDark"
            :aria-label="themeToggleLabel"
            :title="themeToggleLabel"
            @click="toggleTheme"
          >
            <svg v-if="isDark" class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8" />
              <path d="M12 3v1.6M12 19.4V21M4.9 4.9l1.1 1.1M18 18l1.1 1.1M3 12h1.6M19.4 12H21M4.9 19.1 6 18M18 6l1.1-1.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <svg v-else class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M16.5 13.2A6.4 6.4 0 0 1 10.8 4.8 7.2 7.2 0 1 0 19.2 14a6.3 6.3 0 0 1-2.7-.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
            </svg>
          </button>
        </li>
      </ul>

      <div class="md:hidden flex items-center gap-2">
        <button
          type="button"
          class="theme-toggle"
          :aria-pressed="isDark"
          :aria-label="themeToggleLabel"
          :title="themeToggleLabel"
          @click="toggleTheme"
        >
          <svg v-if="isDark" class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8" />
            <path d="M12 3v1.6M12 19.4V21M4.9 4.9l1.1 1.1M18 18l1.1 1.1M3 12h1.6M19.4 12H21M4.9 19.1 6 18M18 6l1.1-1.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <svg v-else class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M16.5 13.2A6.4 6.4 0 0 1 10.8 4.8 7.2 7.2 0 1 0 19.2 14a6.3 6.3 0 0 1-2.7-.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
          </svg>
        </button>
        <button
          class="flex flex-col justify-center items-center w-11 h-11 gap-1.5 focus:outline-none"
          @click="mobileOpen = !mobileOpen"
          aria-label="Abrir navegação"
        >
          <span class="block w-6 h-0.5 transition-all duration-200" :style="{ backgroundColor: 'var(--heading)' }" :class="mobileOpen ? 'rotate-45 translate-y-2' : ''" />
          <span class="block w-6 h-0.5 transition-all duration-200" :style="{ backgroundColor: 'var(--heading)' }" :class="mobileOpen ? 'opacity-0' : ''" />
          <span class="block w-6 h-0.5 transition-all duration-200" :style="{ backgroundColor: 'var(--heading)' }" :class="mobileOpen ? '-rotate-45 -translate-y-2' : ''" />
        </button>
      </div>
    </div>

    <div
      v-show="mobileOpen"
      class="md:hidden border-t border-theme px-4 py-4 flex flex-col gap-4"
      :style="{ backgroundColor: 'var(--bg-page)' }"
    >
      <RouterLink to="/" class="font-semibold text-heading" @click="mobileOpen = false">Home</RouterLink>
      <RouterLink to="/faq" class="font-semibold text-heading" @click="mobileOpen = false">FAQ</RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark, toggleTheme } = useTheme()
const themeToggleLabel = computed(() => (isDark.value ? 'Ativar tema claro' : 'Ativar tema escuro'))
const scrolled = ref(false)
const mobileOpen = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>
