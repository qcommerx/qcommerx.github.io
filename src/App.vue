<template>
  <div class="min-h-screen flex flex-col pb-24 md:pb-0 bg-page text-body">
    <AppNavbar />
    <RouterView />
    <AppFooter />
    <StickyMobileCta />
  </div>
</template>

<script setup>
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'
import StickyMobileCta from './components/StickyMobileCta.vue'
</script>
