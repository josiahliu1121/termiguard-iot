import { ref, computed } from 'vue'

export type ThemeMode = 'dark' | 'light'

const STORAGE_KEY = 'termaguard_theme'
const GLOBAL_THEME_KEY = '__TERMAGUARD_CURRENT_THEME__'

function getInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
  }
  return 'dark'
}

const g = globalThis as Record<string, unknown>
const currentTheme: ReturnType<typeof ref<ThemeMode>> =
  (g[GLOBAL_THEME_KEY] as ReturnType<typeof ref<ThemeMode>> | undefined) ??
  ref<ThemeMode>(getInitialTheme())
g[GLOBAL_THEME_KEY] = currentTheme

export function applyThemeToDom(mode: ThemeMode) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', mode)
    document.documentElement.classList.toggle('light', mode === 'light')
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }
}

export function setTheme(mode: ThemeMode) {
  currentTheme.value = mode
  applyThemeToDom(mode)
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, mode)
  }
}

export function toggleTheme() {
  setTheme(currentTheme.value === 'dark' ? 'light' : 'dark')
}

export function initTheme() {
  applyThemeToDom(currentTheme.value)
}

export function useTheme() {
  const isDark = computed(() => currentTheme.value === 'dark')
  const isLight = computed(() => currentTheme.value === 'light')

  return {
    theme: currentTheme,
    isDark,
    isLight,
    setTheme,
    toggleTheme
  }
}
