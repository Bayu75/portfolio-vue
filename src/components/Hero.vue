<script setup>
import { computed, ref } from "vue";
import { profile } from "../data/portfolio";
import { useLanguage } from "../composables/useLanguage";

const { locale, t } = useLanguage();

const avatarSrc = ref(profile.avatarUrl);

const handleAvatarError = () => {
  if (avatarSrc.value !== profile.avatarFallback) {
    avatarSrc.value = profile.avatarFallback;
  }
};

const nameLines = computed(() => {
  const parts = profile.name.trim().split(/\s+/);
  if (parts.length <= 2) return [profile.name];
  return [parts.slice(0, 2).join(" "), parts.slice(2).join(" ")];
});
</script>

<template>
  <section
    id="home"
    class="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-grid-pattern px-4 pt-8 pb-12 transition-colors duration-300 sm:px-6 sm:pt-10 sm:pb-14 lg:px-8"
  >
    <!-- Soft Blue Decorative Ambient Glow -->
    <div
      class="pointer-events-none absolute top-[45%] left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/15 blur-3xl sm:h-[34rem] sm:w-[34rem] dark:bg-sky-500/15"
      aria-hidden="true"
    ></div>

    <!-- Centered Composition: Full Name Behind Cutout Photo + CTA Buttons -->
    <div
      class="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center"
    >
      <!-- Layered Visual Stage -->
      <div class="relative flex w-full items-end justify-center">
        <!-- Full Name Behind Photo -->
        <h1
          class="pointer-events-none absolute inset-x-0 top-[35%] z-0 -translate-y-1/2 select-none text-center font-display text-[clamp(2.8rem,13.2vw,8.5rem)] font-extrabold leading-[0.95] tracking-tight sm:top-[44%]"
        >
          <div data-sal="slide-up" data-sal-duration="450">
            <span
              v-for="(line, index) in nameLines"
              :key="index"
              :style="{ animationDelay: index === 1 ? '-2.25s' : '0s' }"
              class="animate-smooth-float block whitespace-nowrap bg-gradient-to-b from-blue-600 via-blue-500 to-sky-500 bg-clip-text text-transparent dark:from-sky-300 dark:via-sky-400 dark:to-blue-500"
            >
              {{ line }}
            </span>
          </div>
        </h1>

        <!-- Foreground Cutout Photo -->
        <div
          class="pointer-events-none relative z-10 flex justify-center select-none"
        >
          <img
            data-sal="slide-up"
            data-sal-duration="600"
            data-sal-delay="450"
            :src="avatarSrc"
            :alt="profile.name"
            @error="handleAvatarError"
            class="h-[clamp(300px,58svh,580px)] w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_35px_rgba(15,23,42,0.18)] mask-b-from-75% mask-b-to-transparent transition-transform duration-500 dark:drop-shadow-[0_24px_45px_rgba(2,6,23,0.65)]"
          />
        </div>
      </div>

      <!-- CTA Buttons -->
      <div
        data-sal="slide-up"
        data-sal-duration="450"
        data-sal-delay="850"
        class="relative z-20 -mt-5 flex flex-wrap items-center justify-center gap-3.5 sm:-mt-7 sm:gap-4"
      >
        <a
          href="#projects"
          class="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-600/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/20 dark:hover:bg-sky-400"
        >
          {{ t.hero.viewProjects }}
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>

        <a
          :href="profile.cvUrl?.[locale] || profile.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" x2="12" y1="15" y2="3" />
          </svg>
          {{ t.hero.downloadCv }}
        </a>
      </div>
    </div>
  </section>
</template>