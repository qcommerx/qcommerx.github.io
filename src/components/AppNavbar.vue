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
            class="min-h-[44px] min-w-[44px] px-3 rounded-lg border border-theme text-heading font-semibold hover:border-[var(--badge-border)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            :style="{ outlineColor: 'var(--focus)' }"
            :aria-pressed="isDark"
            :aria-label="isDark ? 'Ativar tema claro' : 'Ativar tema escuro'"
            @click="toggleTheme"
          >
            {{ isDark ? 'Tema claro' : 'Tema escuro' }}
          </button>
        </li>
      </ul>

      <div class="md:hidden flex items-center gap-2">
        <button
          type="button"
          class="min-h-[44px] min-w-[44px] px-3 rounded-lg border border-theme text-heading text-sm font-semibold"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Ativar tema claro' : 'Ativar tema escuro'"
          @click="toggleTheme"
        >
          {{ isDark ? 'Claro' : 'Escuro' }}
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
import { ref, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark, toggleTheme } = useTheme()
const scrolled = ref(false)
const mobileOpen = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>
