<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3"
    :class="scrolled ? 'bg-bg-base shadow-lg' : 'bg-transparent'"
  >
    <div class="container mx-auto px-4 flex items-center justify-between">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center">
        <img src="/assets/img/logo-inverse.svg" width="180" height="55" alt="QCommerx" class="h-12 w-auto" />
      </RouterLink>

      <!-- Desktop Nav -->
      <ul class="hidden md:flex items-center gap-8">
        <li>
          <RouterLink
            to="/"
            class="text-[#E8E8E8] hover:text-brand-secondary transition-colors duration-200 font-semibold"
            :class="{ 'text-brand-secondary': $route.path === '/' }"
          >
            Home
          </RouterLink>
        </li>
        <li>
          <RouterLink
            to="/faq"
            class="text-[#E8E8E8] hover:text-brand-secondary transition-colors duration-200 font-semibold"
            :class="{ 'text-brand-secondary': $route.path === '/faq' }"
          >
            FAQ
          </RouterLink>
        </li>
      </ul>

      <!-- Mobile hamburger -->
      <button
        class="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none"
        @click="mobileOpen = !mobileOpen"
        aria-label="Toggle navigation"
      >
        <span class="block w-6 h-0.5 bg-[#E8E8E8] transition-all duration-200" :class="mobileOpen ? 'rotate-45 translate-y-2' : ''" />
        <span class="block w-6 h-0.5 bg-[#E8E8E8] transition-all duration-200" :class="mobileOpen ? 'opacity-0' : ''" />
        <span class="block w-6 h-0.5 bg-[#E8E8E8] transition-all duration-200" :class="mobileOpen ? '-rotate-45 -translate-y-2' : ''" />
      </button>
    </div>

    <!-- Mobile Menu -->
    <div
      v-show="mobileOpen"
      class="md:hidden bg-bg-base border-t border-white/10 px-4 py-4 flex flex-col gap-4"
    >
      <RouterLink to="/" class="font-semibold text-[#E8E8E8] hover:text-brand-secondary" @click="mobileOpen = false">Home</RouterLink>
      <RouterLink to="/faq" class="font-semibold text-[#E8E8E8] hover:text-brand-secondary" @click="mobileOpen = false">FAQ</RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const mobileOpen = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>
