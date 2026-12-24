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
            <Sun v-if="isDark" class="theme-toggle-icon" :size="20" aria-hidden="true" />
            <Moon v-else class="theme-toggle-icon" :size="20" aria-hidden="true" />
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
          <Sun v-if="isDark" class="theme-toggle-icon" :size="20" aria-hidden="true" />
          <Moon v-else class="theme-toggle-icon" :size="20" aria-hidden="true" />
        </button>
        <button
          class="flex items-center justify-center w-11 h-11 rounded-lg text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          :style="{ outlineColor: 'var(--focus)' }"
          @click="mobileOpen = !mobileOpen"
          :aria-label="mobileOpen ? 'Fechar navegação' : 'Abrir navegação'"
          :aria-expanded="mobileOpen"
        >
          <X v-if="mobileOpen" :size="24" aria-hidden="true" />
          <Menu v-else :size="24" aria-hidden="true" />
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
import { Menu, Moon, Sun, X } from 'lucide-vue-next'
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
