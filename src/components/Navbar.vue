<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile, navLinks } from '../data/portfolio'
import { useLanguage } from '../composables/useLanguage'

defineProps({
  isDark: {
    type: Boolean,
    required: true,
  },
})

const emit = defineEmits(['toggle-theme'])

const { locale, setLanguage, t } = useLanguage()

const isMenuOpen = ref(false)
const activeSection = ref('')
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 12

  const scrollPos = window.scrollY + 120
  let current = ''
  for (const link of navLinks) {
    const el = document.getElementById(link.id)
    if (el && el.offsetTop <= scrollPos) {
      current = link.id
    }
  }
  activeSection.value = current
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const scrollToTop = (event) => {
  event.preventDefault()
  closeMenu()
  window.scrollTo({ top: 0, behavior: 'smooth' })
  activeSection.value = ''
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full border-b transition-colors duration-300 backdrop-blur-md"
    :class="
      isScrolled
        ? 'border-slate-200/90 bg-slate-50/85 shadow-sm shadow-slate-900/5 dark:border-slate-800/90 dark:bg-slate-950/85 dark:shadow-slate-950/40'
        : 'border-slate-200/50 bg-slate-50/70 dark:border-slate-800/50 dark:bg-slate-950/70'
    "
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo -->
      <a
        href="#"
        @click="scrollToTop"
        class="font-display text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 hover:text-blue-600 dark:text-slate-100 dark:hover:text-sky-400"
      >
        {{ profile.shortName }}<span class="text-blue-600 dark:text-sky-400">.</span>
      </a>

      <!-- Desktop Navigation -->
      <nav
        class="hidden items-center gap-1 md:flex"
        :aria-label="locale === 'id' ? 'Navigasi utama' : 'Main navigation'"
      >
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="link.href"
          class="rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200"
          :class="
            activeSection === link.id
              ? 'bg-blue-50 text-blue-600 dark:bg-sky-500/10 dark:text-sky-400'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
          "
        >
          {{ t.nav?.[link.id] || link.label }}
        </a>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-2">
        <!-- Language Toggle Button (ID / EN) -->
        <div
          role="group"
          :aria-label="locale === 'id' ? 'Pilih bahasa' : 'Select language'"
          class="relative inline-flex h-10 items-center rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900"
        >
          <!-- Indikator Aktif Bergeser -->
          <span
            aria-hidden="true"
            class="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-white shadow-xs transition-transform duration-300 ease-out dark:bg-slate-800"
            :class="locale === 'en' ? 'translate-x-full' : 'translate-x-0'"
          ></span>

          <button
            type="button"
            @click="setLanguage('id')"
            :aria-pressed="locale === 'id'"
            class="relative z-10 w-9 py-1 text-xs font-bold tracking-wide transition-colors duration-200 cursor-pointer"
            :class="
              locale === 'id'
                ? 'text-blue-600 dark:text-sky-400'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            "
          >
            ID
          </button>

          <button
            type="button"
            @click="setLanguage('en')"
            :aria-pressed="locale === 'en'"
            class="relative z-10 w-9 py-1 text-xs font-bold tracking-wide transition-colors duration-200 cursor-pointer"
            :class="
              locale === 'en'
                ? 'text-blue-600 dark:text-sky-400'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            "
          >
            EN
          </button>
        </div>

        <!-- Theme Toggle Button -->
        <button
          type="button"
          @click="emit('toggle-theme')"
          :aria-label="
            isDark
              ? locale === 'id'
                ? 'Aktifkan Light Mode'
                : 'Enable Light Mode'
              : locale === 'id'
                ? 'Aktifkan Dark Mode'
                : 'Enable Dark Mode'
          "
          :title="isDark ? 'Light Mode' : 'Dark Mode'"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors duration-300 hover:border-blue-300 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400 dark:focus:ring-sky-500/40 cursor-pointer"
        >
          <!-- Sun Icon (shown in dark mode to switch to light) -->
          <svg
            v-if="isDark"
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
          <!-- Moon Icon (shown in light mode to switch to dark) -->
          <svg
            v-else
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </button>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          @click="isMenuOpen = !isMenuOpen"
          :aria-expanded="isMenuOpen"
          :aria-label="locale === 'id' ? 'Toggle menu navigasi' : 'Toggle navigation menu'"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors duration-300 hover:border-blue-300 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400 cursor-pointer"
        >
          <svg
            v-if="!isMenuOpen"
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="4" x2="20" y1="7" y2="7" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="17" y2="17" />
          </svg>
          <svg
            v-else
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Panel -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="isMenuOpen"
        class="absolute inset-x-0 top-full border-b border-t border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-900/95"
      >
        <nav
          class="flex flex-col gap-1"
          :aria-label="locale === 'id' ? 'Navigasi mobile' : 'Mobile navigation'"
        >
          <a
            v-for="link in navLinks"
            :key="link.id"
            :href="link.href"
            @click="closeMenu"
            class="rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200"
            :class="
              activeSection === link.id
                ? 'bg-blue-50 text-blue-600 dark:bg-sky-500/10 dark:text-sky-400'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            "
          >
            {{ t.nav?.[link.id] || link.label }}
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>