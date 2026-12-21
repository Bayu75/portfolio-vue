<script setup>
import { ref } from "vue";
import { skills } from "../data/portfolio";

const isPaused = ref(false);
</script>

<template>
  <section
    id="skills"
    class="scroll-mt-16 border-y border-slate-200/70 bg-white/50 py-20 sm:py-24 transition-colors duration-300 dark:border-slate-800/70 dark:bg-slate-900/30"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="mx-auto mb-12 max-w-2xl text-center">
        <span
          class="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          Skills
        </span>
        <h2
          class="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          Teknologi &amp; Tools
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          Kombinasi framework frontend modern, ekosistem backend yang tangguh,
          serta tools kolaborasi desain dan versi kode.
        </p>
      </div>

      <!-- Infinite Left-to-Right Marquee -->
      <div class="marquee-mask overflow-hidden py-4">
        <div class="marquee-track" :class="{ 'is-paused': isPaused }">
          <div
            v-for="copy in 2"
            :key="copy"
            :aria-hidden="copy === 2"
            class="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5"
          >
            <article
              v-for="skill in skills"
              :key="`${copy}-${skill.name}`"
              @mouseenter="isPaused = true"
              @mouseleave="isPaused = false"
              @focusin="isPaused = true"
              @focusout="isPaused = false"
              tabindex="0"
              class="group flex w-36 shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 focus:outline-none focus:ring-2 focus:ring-blue-500/40 sm:w-44 sm:p-6 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-400 dark:hover:shadow-sky-500/10 dark:focus:ring-sky-500/40"
            >
              <!-- Icon Container -->
              <div
                class="mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors duration-300 group-hover:bg-blue-50 group-hover:text-blue-600 dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-sky-500/15 dark:group-hover:text-sky-400"
              >
                <!-- Vue -->
                <svg
                  v-if="skill.key === 'vue'"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M2 3h4l6 10.5L18 3h4L12 20.5 2 3Z" />
                  <path
                    d="M6.8 3h3.4L12 6.2 13.8 3h3.4L12 12 6.8 3Z"
                    opacity="0.55"
                  />
                </svg>

                <!-- React -->
                <svg
                  v-else-if="skill.key === 'react'"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="2"
                    fill="currentColor"
                    stroke="none"
                  />
                  <ellipse cx="12" cy="12" rx="10" ry="4.2" />
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="10"
                    ry="4.2"
                    transform="rotate(60 12 12)"
                  />
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="10"
                    ry="4.2"
                    transform="rotate(120 12 12)"
                  />
                </svg>

                <!-- Tailwind CSS -->
                <svg
                  v-else-if="skill.key === 'tailwind'"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z"
                  />
                </svg>

                <!-- JavaScript -->
                <span
                  v-else-if="skill.key === 'javascript'"
                  class="font-display text-sm font-extrabold tracking-tight"
                >
                  JS
                </span>

                <!-- PHP -->
                <span
                  v-else-if="skill.key === 'php'"
                  class="font-display text-xs font-extrabold tracking-wide"
                >
                  PHP
                </span>

                <!-- Laravel -->
                <svg
                  v-else-if="skill.key === 'laravel'"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4 6l4-2 4 2v6l4-2 4 2v6l-4 2-4-2-4 2-4-2V6Z" />
                  <path d="M8 4v6l4 2 4-2" />
                  <path d="M12 12v6" />
                </svg>

                <!-- Node.js -->
                <svg
                  v-else-if="skill.key === 'nodejs'"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
                  <path d="M9.5 15V9l5 6V9" />
                </svg>

                <!-- MySQL / Database -->
                <svg
                  v-else-if="skill.key === 'mysql'"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                </svg>

                <!-- Figma -->
                <svg
                  v-else-if="skill.key === 'figma'"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5Z"
                  />
                  <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z" />
                  <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0Z" />
                  <path
                    d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0Z"
                  />
                  <path
                    d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5Z"
                  />
                </svg>

                <!-- Git -->
                <svg
                  v-else
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="18" cy="18" r="3" />
                  <circle cx="6" cy="6" r="3" />
                  <path d="M6 21V9a9 9 0 0 0 9 9" />
                  <circle cx="6" cy="18" r="3" />
                </svg>
              </div>

              <h3
                class="font-display text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100"
              >
                {{ skill.name }}
              </h3>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {{ skill.category }}
              </p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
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
