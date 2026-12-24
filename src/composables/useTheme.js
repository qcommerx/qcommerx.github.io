import { computed, ref } from 'vue'

const STORAGE_KEY = 'qcommerx-theme'
const theme = ref('light')

function applyTheme(next) {
  const value = next === 'dark' ? 'dark' : 'light'
  theme.value = value
  document.documentElement.classList.toggle('dark', value === 'dark')
  document.documentElement.dataset.theme = value
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', value === 'dark' ? '#0B1120' : '#F8FAFC')
}

export function initTheme() {
  let stored = 'light'
  try {
    stored = localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    stored = 'light'
  }
  applyTheme(stored)
}

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  function toggleTheme() {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore quota / private mode */
    }
  }

  return { theme, isDark, toggleTheme }
}
