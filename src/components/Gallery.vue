<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { motion, AnimatePresence } from 'motion-v'
import { gallery } from '../data/portfolio'
import { useLanguage } from '../composables/useLanguage'

const { locale, t } = useLanguage()
const selectedItem = ref(null)
const isDesktop = ref(
  typeof window !== 'undefined' ? window.innerWidth >= 768 : false
)

const smoothEase = [0.25, 1, 0.5, 1]
const springTransition = { type: 'spring', stiffness: 400, damping: 25 }
const cardHoverTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 24,
  mass: 0.8,
}
const inViewConfig = { once: true, amount: 0.05 }

let mediaQuery = null

const handleScreenChange = (e) => {
  isDesktop.value = e.matches
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    mediaQuery = window.matchMedia('(min-width: 768px)')
    isDesktop.value = mediaQuery.matches
    mediaQuery.addEventListener('change', handleScreenChange)
  }
})

onUnmounted(() => {
  if (mediaQuery) {
    mediaQuery.removeEventListener('change', handleScreenChange)
  }
})

const getCardRotate = (index) => {
  if (!isDesktop.value) return 0
  return index % 2 === 0 ? -1.5 : 1.5
}

const openPreview = (item) => {
  selectedItem.value = item
}

const closePreview = () => {
  selectedItem.value = null
}
</script>

<template>
  <section
    id="gallery"
    class="scroll-mt-16 overflow-x-clip py-20 transition-colors duration-300 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading (Diselaraskan dengan Certificates & Contact) -->
      <div class="mx-auto mb-12 max-w-2xl text-center">
        <motion.span
          :initial="{ opacity: 0, y: 28 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, delay: 0.05, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="inline-block py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          {{ t.gallery?.badge || 'Gallery & Memories' }}
        </motion.span>
        <motion.h2
          :initial="{ opacity: 0, y: 32 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.85, delay: 0.15, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          {{ t.gallery?.title || 'Dokumentasi & Momen Kegiatan' }}
        </motion.h2>
        <motion.p
          :initial="{ opacity: 0, y: 32 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.85, delay: 0.25, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="mt-3 text-base text-slate-600 dark:text-slate-400"
        >
          {{
            t.gallery?.subtitle ||
            'Catatan visual dari berbagai kegiatan organisasi, kepanitiaan, dan kebersamaan tim di kampus maupun lapangan.'
          }}
        </motion.p>
      </div>

      <!-- Balanced 2-Column Natural Framed Grid -->
      <div
        class="mx-auto grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2 md:items-start lg:gap-10"
      >
        <motion.article
          v-for="(item, index) in gallery"
          :key="item.id"
          :initial="{
            opacity: 0,
            y: 24,
            rotate: getCardRotate(index),
          }"
          :whileInView="{
            opacity: 1,
            y: 0,
            rotate: getCardRotate(index),
            transition: {
              duration: 0.55,
              delay: 0.1 + index * 0.1,
              ease: smoothEase,
            },
          }"
          :whileHover="{
            y: -6,
            rotate: 0,
            scale: 1.01,
            transition: cardHoverTransition,
          }"
          :whileTap="{
            scale: 0.985,
            transition: springTransition,
          }"
          :inViewOptions="inViewConfig"
          @click="openPreview(item)"
          :class="index % 2 === 1 ? 'md:mt-6' : ''"
          class="group cursor-pointer rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-sm transition-[border-color,box-shadow] duration-300 will-change-transform hover:border-blue-400/70 hover:shadow-lg sm:p-4 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-500/50"
        >
          <div
            class="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-950"
          >
            <img
              :src="item.image"
              :alt="item.title?.[locale] || item.title"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            <!-- Top-Left Pill Badge -->
            <span
              class="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm dark:bg-slate-900/95 dark:text-slate-100"
            >
              {{ item.category?.[locale] || item.category }}
              &bull;
              {{ item.year }}
            </span>
          </div>

          <!-- Card Caption Footer -->
          <div class="mt-3.5 flex items-end justify-between gap-3 px-1">
            <div class="min-w-0">
              <h3
                class="font-display text-base font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-blue-600 sm:text-lg dark:text-slate-100 dark:group-hover:text-sky-400"
              >
                {{ item.title?.[locale] || item.title }}
              </h3>
              <p
                v-if="item.location"
                class="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
              >
                <Icon
                  icon="ri:map-pin-line"
                  class="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-sky-400"
                />
                <span class="truncate">{{ item.location }}</span>
              </p>
            </div>

            <span
              class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition-colors duration-200 group-hover:border-blue-300 group-hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:group-hover:border-sky-500/50 dark:group-hover:text-sky-400"
            >
              <Icon icon="ri:fullscreen-line" class="h-4 w-4" />
            </span>
          </div>
        </motion.article>
      </div>
    </div>

    <!-- Lightbox Modal untuk Detail & Foto Ukuran Penuh -->
    <AnimatePresence>
      <motion.div
        v-if="selectedItem"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1, transition: { duration: 0.25 } }"
        :exit="{ opacity: 0, transition: { duration: 0.2 } }"
        @click.self="closePreview"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      >
        <motion.div
          :initial="{ opacity: 0, scale: 0.94, y: 16 }"
          :animate="{
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.35, ease: smoothEase },
          }"
          :exit="{
            opacity: 0,
            scale: 0.96,
            y: 10,
            transition: { duration: 0.2, ease: smoothEase },
          }"
          class="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div class="mb-3 flex items-start justify-between gap-4">
            <div>
              <span
                class="inline-block text-xs font-semibold text-blue-600 dark:text-sky-400"
              >
                {{ selectedItem.category?.[locale] || selectedItem.category }}
                &bull;
                {{ selectedItem.year }}
              </span>
              <h4
                class="mt-0.5 font-display text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100"
              >
                {{ selectedItem.title?.[locale] || selectedItem.title }}
              </h4>
              <p
                v-if="selectedItem.location"
                class="text-xs text-slate-500 dark:text-slate-400"
              >
                {{ selectedItem.location }}
              </p>
            </div>

            <motion.button
              type="button"
              @click="closePreview"
              :whileHover="{ scale: 1.05 }"
              :whileTap="{ scale: 0.95 }"
              :transition="springTransition"
              :aria-label="locale === 'id' ? 'Tutup pratinjau' : 'Close preview'"
              class="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <Icon icon="ri:close-line" class="h-5 w-5" />
            </motion.button>
          </div>

          <img
            :src="selectedItem.image"
            :alt="selectedItem.title?.[locale] || selectedItem.title"
            class="max-h-[65vh] w-full rounded-xl bg-slate-100 object-contain dark:bg-slate-950"
          />

          <p
            v-if="selectedItem.caption"
            class="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400"
          >
            {{ selectedItem.caption?.[locale] || selectedItem.caption }}
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </section>
</template>