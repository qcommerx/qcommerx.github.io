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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
