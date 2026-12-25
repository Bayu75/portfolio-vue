<script setup>
import { Icon } from '@iconify/vue'
import { motion } from 'motion-v'
import { about, profile } from '../data/portfolio'
import { useLanguage } from '../composables/useLanguage'

const { locale, t } = useLanguage()

const smoothEase = [0.25, 1, 0.5, 1]
const springTransition = { type: 'spring', stiffness: 400, damping: 25 }
const inViewConfig = { once: true, amount: 0.25 }
</script>

<template>
  <section
    id="about"
    class="scroll-mt-16 py-20 transition-colors duration-300 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="mb-8 max-w-2xl">
        <motion.span
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.75, delay: 0.05, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="inline-block py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          {{ about.badge?.[locale] || t.about.badge }}
        </motion.span>
        <motion.h2
          :initial="{ opacity: 0, y: 28 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.85, delay: 0.15, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          {{ about.heading?.[locale] || about.heading }}
        </motion.h2>
      </div>

      <!-- Borderless Content -->
      <div>
        <motion.div
          :initial="{ opacity: 0, y: 28 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.85, delay: 0.25, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="max-w-6xl space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
        >
          <p
            v-for="(paragraph, idx) in about.paragraphs?.[locale] || about.paragraphs"
            :key="idx"
          >
            {{ paragraph }}
          </p>
        </motion.div>

        <!-- Info & Social Media -->
        <motion.div
          :initial="{ opacity: 0, y: 24 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, delay: 0.32, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="mt-10 flex flex-col justify-between gap-6 border-t border-slate-200/80 pt-7 sm:flex-row sm:items-end dark:border-slate-800/80"
        >
          <!-- Lokasi & Fokus Utama -->
          <div class="grid grid-cols-2 gap-6 sm:flex sm:gap-10">
            <div>
              <p
                class="text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                {{ t.about.locationLabel }}
              </p>
              <p
                class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                {{ profile.location?.[locale] || profile.location }}
              </p>
            </div>
            <div>
              <p
                class="text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                {{ t.about.focusLabel }}
              </p>
              <p
                class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                {{ profile.role?.[locale] || profile.role }}
              </p>
            </div>
          </div>

          <!-- Social Icons -->
          <div class="flex items-center gap-3">
            <!-- GitHub -->
            <motion.a
              :initial="{ opacity: 0, y: 16 }"
              :whileInView="{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, delay: 0.38, ease: smoothEase },
              }"
              :inViewOptions="{ once: true }"
              :whileHover="{ y: -2, scale: 1.05 }"
              :whileTap="{ scale: 0.95 }"
              :transition="springTransition"
              :href="profile.socials.github"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
            >
              <Icon icon="ri:github-fill" class="h-4 w-4" />
            </motion.a>

            <!-- LinkedIn -->
            <motion.a
              :initial="{ opacity: 0, y: 16 }"
              :whileInView="{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, delay: 0.46, ease: smoothEase },
              }"
              :inViewOptions="{ once: true }"
              :whileHover="{ y: -2, scale: 1.05 }"
              :whileTap="{ scale: 0.95 }"
              :transition="springTransition"
              :href="profile.socials.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
            >
              <Icon icon="ri:linkedin-fill" class="h-4 w-4" />
            </motion.a>

            <!-- Instagram -->
            <motion.a
              :initial="{ opacity: 0, y: 16 }"
              :whileInView="{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, delay: 0.54, ease: smoothEase },
              }"
              :inViewOptions="{ once: true }"
              :whileHover="{ y: -2, scale: 1.05 }"
              :whileTap="{ scale: 0.95 }"
              :transition="springTransition"
              :href="profile.socials.instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
            >
              <Icon icon="ri:instagram-line" class="h-4 w-4" />
            </motion.a>

            <!-- Email -->
            <motion.a
              :initial="{ opacity: 0, y: 16 }"
              :whileInView="{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, delay: 0.62, ease: smoothEase },
              }"
              :inViewOptions="{ once: true }"
              :whileHover="{ y: -2, scale: 1.05 }"
              :whileTap="{ scale: 0.95 }"
              :transition="springTransition"
              :href="`mailto:${profile.socials.email}`"
              aria-label="Email"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
            >
              <Icon icon="ri:mail-line" class="h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
</template>