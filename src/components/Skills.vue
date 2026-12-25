<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { motion } from 'motion-v'
import { skills } from '../data/portfolio'
import { useLanguage } from '../composables/useLanguage'

const { locale, t } = useLanguage()
const isPaused = ref(false)

const easeOutExpo = [0.22, 1, 0.5, 1]
const springTransition = { type: 'spring', stiffness: 400, damping: 25 }
const inViewConfig = { once: true, amount: 0.2 }

const revealUp = (delay = 0) => ({
  opacity: 1,
  y: 0,
  transition: { duration: 0.75, delay, ease: easeOutExpo },
})

const skillIcons = {
  vue: 'simple-icons:vuedotjs',
  react: 'simple-icons:react',
  tailwind: 'simple-icons:tailwindcss',
  javascript: 'simple-icons:javascript',
  php: 'simple-icons:php',
  laravel: 'simple-icons:laravel',
  nodejs: 'simple-icons:nodedotjs',
  mysql: 'simple-icons:mysql',
  figma: 'simple-icons:figma',
  git: 'simple-icons:git',
  python: 'simple-icons:python',
}
</script>

<template>
  <section
    id="skills"
    class="scroll-mt-16 border-y border-slate-200/70 bg-white/50 py-16 transition-colors duration-300 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
        <motion.span
          :initial="{ opacity: 0, y: 32 }"
          :whileInView="revealUp(0)"
          :inViewOptions="inViewConfig"
          class="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          {{ t.skills?.badge || 'Skills' }}
        </motion.span>

        <motion.h2
          :initial="{ opacity: 0, y: 36 }"
          :whileInView="revealUp(0.1)"
          :inViewOptions="inViewConfig"
          class="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:mt-4 sm:text-4xl dark:text-slate-100"
        >
          {{ t.skills?.title || 'Teknologi & Tools' }}
        </motion.h2>

        <motion.p
          :initial="{ opacity: 0, y: 36 }"
          :whileInView="revealUp(0.2)"
          :inViewOptions="inViewConfig"
          class="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400"
        >
          {{
            t.skills?.subtitle ||
            'Kombinasi framework frontend modern, ekosistem backend yang tangguh, serta tools kolaborasi desain dan versi kode.'
          }}
        </motion.p>
      </div>

      <!-- Infinite Left-to-Right Marquee -->
      <motion.div
        :initial="{ opacity: 0, y: 40 }"
        :whileInView="revealUp(0.3)"
        :inViewOptions="inViewConfig"
        class="marquee-mask overflow-hidden py-3"
      >
        <div class="marquee-track" :class="{ 'is-paused': isPaused }">
          <div
            v-for="copy in 2"
            :key="copy"
            :aria-hidden="copy === 2"
            class="flex shrink-0 items-stretch gap-3 pr-3 sm:gap-4 sm:pr-4"
          >
            <motion.article
              v-for="skill in skills"
              :key="`${copy}-${skill.name}`"
              :whileHover="{ y: -4 }"
              :whileTap="{ scale: 0.98 }"
              :transition="springTransition"
              @mouseenter="isPaused = true"
              @mouseleave="isPaused = false"
              @focusin="isPaused = true"
              @focusout="isPaused = false"
              @touchstart.passive="isPaused = true"
              @touchend="isPaused = false"
              tabindex="0"
              class="group flex w-28 shrink-0 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3.5 text-center shadow-sm transition-colors duration-300 hover:border-blue-500 hover:shadow-md hover:shadow-blue-500/10 focus:outline-none focus:ring-2 focus:ring-blue-500/40 sm:w-36 sm:rounded-2xl sm:p-4 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-400 dark:hover:shadow-sky-500/10 dark:focus:ring-sky-500/40"
            >
              <!-- Icon Container -->
              <div
                class="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-colors duration-300 group-hover:bg-blue-50 group-hover:text-blue-600 sm:mb-3 sm:h-10 sm:w-10 sm:rounded-xl dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-sky-500/15 dark:group-hover:text-sky-400"
              >
                <Icon
                  :icon="skillIcons[skill.key] || 'ri:code-s-slash-line'"
                  class="h-4 w-4 sm:h-5 sm:w-5"
                />
              </div>

              <h3
                class="line-clamp-1 font-display text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100"
              >
                {{ skill.name }}
              </h3>
              <p
                class="mt-0.5 line-clamp-1 text-[11px] text-slate-500 sm:mt-1 sm:text-xs dark:text-slate-400"
              >
                {{ skill.category?.[locale] || skill.category }}
              </p>
            </motion.article>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
</template>

<style scoped>
.marquee-mask {
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    black 4%,
    black 96%,
    transparent
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    black 4%,
    black 96%,
    transparent
  );
}

@media (min-width: 640px) {
  .marquee-mask {
    -webkit-mask-image: linear-gradient(
      to right,
      transparent,
      black 8%,
      black 92%,
      transparent
    );
    mask-image: linear-gradient(
      to right,
      transparent,
      black 8%,
      black 92%,
      transparent
    );
  }
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-ltr 28s linear infinite;
  will-change: transform;
}

.marquee-track.is-paused {
  animation-play-state: paused;
}

@keyframes marquee-ltr {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-mask {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee-track {
    animation: none;
  }
}
</style>