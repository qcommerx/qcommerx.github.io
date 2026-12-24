<template>
  <footer class="mt-auto">
    <div class="container mx-auto px-4 py-8 lg:py-10">
      <hr class="border-theme mb-6" />
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm mb-0 text-muted">Copyright &copy; {{ year }} QCommerx</p>
        <ul class="flex items-center gap-4">
          <li>
            <a
              href="https://www.instagram.com/qc.br/"
              rel="noopener noreferrer"
              target="_blank"
              class="text-muted hover:text-accent transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram :size="20" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Instagram } from 'lucide-vue-next'

const year = new Date().getFullYear()
</script>
