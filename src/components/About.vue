<script setup>
import { about, profile } from "../data/portfolio";
</script>

<template>
  <section
    id="about"
    class="scroll-mt-16 py-20 sm:py-24 transition-colors duration-300"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="mb-12 max-w-2xl">
        <span
          class="inline-block py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          {{ about.badge }}
        </span>
        <h2
          class="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          {{ about.heading }}
        </h2>
      </div>

      <div class="grid gap-8 lg:grid-cols-12 lg:items-start">
        <!-- Profile Summary Card -->
        <div
          class="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-colors duration-300 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div
            class="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400"
          >
            <p v-for="(paragraph, idx) in about.paragraphs" :key="idx">
              {{ paragraph }}
            </p>
          </div>

          <div
            class="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800"
          >
            <div>
              <p
                class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-500"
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
                class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-500"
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
        </div>

        <!-- Focus Points Stack -->
        <div class="space-y-4 lg:col-span-6">
          <div
            v-for="item in about.highlights"
            :key="item.title"
            class="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-400/70 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-500/50"
          >
            <div
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white dark:bg-sky-500/10 dark:text-sky-400 dark:group-hover:bg-sky-500 dark:group-hover:text-slate-950"
            >
              <!-- Layout Icon -->
              <svg
                v-if="item.icon === 'layout'"
                class="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
              <!-- Server Icon -->
              <svg
                v-else-if="item.icon === 'server'"
                class="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
                <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
                <line x1="6" x2="6.01" y1="6" y2="6" />
                <line x1="6" x2="6.01" y1="18" y2="18" />
              </svg>
              <!-- Sparkles Icon -->
              <svg
                v-else
                class="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M12 3 9.5 8.5 4 11l5.5 2.5L12 19l2.5-5.5L20 11l-5.5-2.5L12 3Z"
                />
                <path d="M5 3v4" />
                <path d="M19 17v4" />
                <path d="M3 5h4" />
                <path d="M17 19h4" />
              </svg>
            </div>

            <div>
              <h3
                class="font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-slate-100"
              >
                {{ item.title }}
              </h3>
              <p
                class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
              >
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
