<script setup>
import { Icon } from '@iconify/vue'
import { about, profile } from '../data/portfolio'
</script>

<template>
  <section
    id="about"
    class="scroll-mt-16 py-20 sm:py-24 transition-colors duration-300"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="mb-10 max-w-2xl">
        <span
          class="inline-block py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          {{ about.badge }}
        </span>
        <h2
          class="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          {{ about.heading }}
        </h2>
      </div>

      <!-- Profile Summary Card -->
      <div
        class="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-colors duration-300 sm:p-10 dark:border-slate-800 dark:bg-slate-900"
      >
        <div
          class="space-y-4 text-base leading-relaxed text-slate-600 text-sm md:text-lg dark:text-slate-400"
        >
          <p v-for="(paragraph, idx) in about.paragraphs" :key="idx">
            {{ paragraph }}
          </p>
        </div>    

        <!-- Info & Social Media -->
        <div
          class="mt-8 flex flex-col justify-between gap-6 border-t border-slate-200 pt-6 sm:flex-row sm:items-end dark:border-slate-800"
        >
          <!-- Lokasi & Fokus Utama -->
          <div class="grid grid-cols-2 gap-6 sm:flex sm:gap-10">
            <div>
              <p
                class="text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                Lokasi
              </p>
              <p
                class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                {{ profile.location }}
              </p>
            </div>
            <div>
              <p
                class="text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                Fokus Utama
              </p>
              <p
                class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                {{ profile.role }}
              </p>
            </div>
          </div>
          <!-- Social Icons -->
          <div class="flex items-center gap-3">
            <!-- GitHub -->
            <a
              :href="profile.socials.github"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:bg-white hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:bg-slate-900 dark:hover:text-sky-400"
            >
              <Icon icon="ri:github-fill" class="h-4 w-4" />
            </a>

            <!-- LinkedIn -->
            <a
              :href="profile.socials.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:bg-white hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:bg-slate-900 dark:hover:text-sky-400"
            >
              <Icon icon="ri:linkedin-fill" class="h-4 w-4" />
            </a>

            <!-- Instagram -->
            <a
              :href="profile.socials.instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:bg-white hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:bg-slate-900 dark:hover:text-sky-400"
            >
              <Icon icon="ri:instagram-line" class="h-4 w-4" />
            </a>

            <!-- Email -->
            <a
              :href="`mailto:${profile.socials.email}`"
              aria-label="Email"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:bg-white hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:bg-slate-900 dark:hover:text-sky-400"
            >
              <Icon icon="ri:mail-line" class="h-4 w-4" />
            </a>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>