<script setup>
import { Icon } from "@iconify/vue";
import { profile, navLinks } from "../data/portfolio";
import { useLanguage } from "../composables/useLanguage";

const { locale, t } = useLanguage();
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer
    class="border-t border-slate-200 bg-slate-50 py-10 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <!-- Brand & Copyright -->
        <div class="text-center sm:text-left">
          <a
            href="#home"
            class="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {{ profile.shortName
            }}<span class="text-blue-600 dark:text-sky-400">.</span>
          </a>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            &copy; {{ currentYear }} {{ profile.name }}.
            <span v-if="t.footer?.rights">{{ t.footer.rights }}</span>
          </p>
        </div>

        <!-- Quick Links -->
        <nav
          class="flex flex-wrap items-center justify-center gap-5"
          :aria-label="locale === 'id' ? 'Navigasi footer' : 'Footer navigation'"
        >
          <a
            v-for="link in navLinks"
            :key="link.id"
            :href="link.href"
            class="text-xs font-medium text-slate-600 transition-colors duration-200 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-400"
          >
            {{ t.nav?.[link.id] || link.label }}
          </a>
        </nav>

        <!-- Social Icons -->
        <div class="flex items-center gap-3">
          <!-- GitHub -->
          <a
            :href="profile.socials.github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
          >
            <Icon icon="ri:github-fill" class="h-4 w-4" />
          </a>

          <!-- LinkedIn -->
          <a
            :href="profile.socials.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
          >
            <Icon icon="ri:linkedin-fill" class="h-4 w-4" />
          </a>

          <!-- Instagram -->
          <a
            :href="profile.socials.instagram"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
          >
            <Icon icon="ri:instagram-line" class="h-4 w-4" />
          </a>

          <!-- Email -->
          <a
            :href="`mailto:${profile.socials.email}`"
            aria-label="Email"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
          >
            <Icon icon="ri:mail-line" class="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>