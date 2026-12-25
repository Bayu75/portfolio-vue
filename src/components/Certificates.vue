<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { motion, AnimatePresence } from 'motion-v'
import { certificates } from '../data/portfolio'
import { useLanguage } from '../composables/useLanguage'

const { locale, t } = useLanguage()
const selectedCert = ref(null)

const smoothEase = [0.25, 1, 0.5, 1]
const springTransition = { type: 'spring', stiffness: 400, damping: 25 }
const inViewConfig = { once: true, amount: 0.25 }

const openPreview = (cert) => {
  selectedCert.value = cert
}

const closePreview = () => {
  selectedCert.value = null
}
</script>

<template>
  <section
    id="certificates"
    class="scroll-mt-16 border-y border-slate-200/70 bg-white/50 py-20 transition-colors duration-300 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="mx-auto mb-12 max-w-2xl text-center">
        <motion.span
          :initial="{ opacity: 0, y: 28 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, delay: 0.05, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          {{ t.certificates?.badge || 'Certificates' }}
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
          {{ t.certificates?.title || 'Sertifikasi & Pelatihan' }}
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
            t.certificates?.subtitle ||
            'Bukti kompetensi teknis dan penyelesaian program pelatihan di bidang pengembangan perangkat lunak.'
          }}
        </motion.p>
      </div>

      <!-- Certificates Grid -->
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <motion.article
          v-for="(cert, index) in certificates"
          :key="cert.id"
          :initial="{ opacity: 0, y: 44 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.85,
              delay: 0.15 + (index % 3) * 0.12,
              ease: smoothEase,
            },
          }"
          :inViewOptions="inViewConfig"
          :whileHover="{ y: -5 }"
          :transition="springTransition"
          class="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-blue-400/70 hover:shadow-lg hover:shadow-blue-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-500/50 dark:hover:shadow-sky-500/10"
        >
          <div>
            <!-- Certificate Image Thumbnail -->
            <div
              @click="openPreview(cert)"
              class="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-slate-100 bg-slate-100 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950"
            >
              <img
                :src="cert.image"
                :alt="cert.title?.[locale] || cert.title"
                loading="lazy"
                class="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
              />

              <!-- Year Badge -->
              <span
                class="absolute top-3 right-3 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-md"
              >
                {{ cert.date?.[locale] || cert.date }}
              </span>

              <!-- Hover Zoom Indicator -->
              <div
                class="absolute inset-0 flex items-center justify-center bg-slate-950/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <span
                  class="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-900 shadow-md"
                >
                  <Icon icon="ri:zoom-in-line" class="h-4 w-4 text-blue-600" />
                  {{ t.certificates?.zoomIn || 'Perbesar' }}
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="p-6 pb-4">
              <p class="text-xs font-semibold text-blue-600 dark:text-sky-400">
                {{ cert.issuer }}
              </p>
              <h3
                class="mt-1.5 font-display text-lg font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-sky-400"
              >
                {{ cert.title?.[locale] || cert.title }}
              </h3>
              <p
                v-if="cert.credentialId"
                class="mt-2 font-mono text-xs text-slate-400 dark:text-slate-500"
              >
                ID: {{ cert.credentialId }}
              </p>
            </div>
          </div>

          <!-- Action Footer -->
          <div
            class="mx-6 mb-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800/80"
          >
            <a
              v-if="cert.credentialUrl"
              :href="cert.credentialUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <span>{{ t.certificates?.verify || 'Verifikasi Kredensial' }}</span>
              <Icon icon="ri:external-link-line" class="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              @click="openPreview(cert)"
              class="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              <Icon icon="ri:fullscreen-line" class="h-3.5 w-3.5" />
              <span>{{ t.certificates?.viewFull || 'Lihat Penuh' }}</span>
            </button>
          </div>
        </motion.article>
      </div>
    </div>

    <!-- Lightbox Modal untuk Membaca Detail Sertifikat -->
    <AnimatePresence>
      <motion.div
        v-if="selectedCert"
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
              <h4
                class="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100"
              >
                {{ selectedCert.title?.[locale] || selectedCert.title }}
              </h4>
              <p class="text-xs text-slate-500 dark:text-slate-400">
                {{ selectedCert.issuer }} &bull;
                {{ selectedCert.date?.[locale] || selectedCert.date }}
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
            :src="selectedCert.image"
            :alt="selectedCert.title?.[locale] || selectedCert.title"
            class="max-h-[75vh] w-full rounded-xl bg-slate-100 object-contain dark:bg-slate-950"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </section>
</template>