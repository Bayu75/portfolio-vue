<script setup>
import { computed, ref } from "vue";
import { motion, useMotionValue, useSpring } from "motion-v";
import { Icon } from "@iconify/vue";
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

const smoothEase = [0.25, 1, 0.5, 1];
const springTransition = { type: "spring", stiffness: 400, damping: 25 };

// Motion values untuk parallax kursor (tanpa memicu re-render Vue)
const rawTextX = useMotionValue(0);
const rawTextY = useMotionValue(0);
const rawPhotoX = useMotionValue(0);
const rawPhotoY = useMotionValue(0);

const textX = useSpring(rawTextX, { stiffness: 120, damping: 20 });
const textY = useSpring(rawTextY, { stiffness: 120, damping: 20 });
const photoX = useSpring(rawPhotoX, { stiffness: 150, damping: 22 });
const photoY = useSpring(rawPhotoY, { stiffness: 150, damping: 22 });

const handlePointerMove = (event) => {
  if (
    typeof window !== "undefined" &&
    !window.matchMedia("(pointer: fine)").matches
  ) {
    return;
  }

  const rect = event.currentTarget.getBoundingClientRect();
  const normX = (event.clientX - rect.left) / rect.width - 0.5;
  const normY = (event.clientY - rect.top) / rect.height - 0.5;

  // Lapisan nama di belakang bergerak berlawanan arah kursor
  rawTextX.set(-normX * 26);
  rawTextY.set(-normY * 16);

  // Lapisan foto di depan bergerak halus searah kursor
  rawPhotoX.set(normX * 10);
  rawPhotoY.set(normY * 4);
};

const handlePointerLeave = () => {
  rawTextX.set(0);
  rawTextY.set(0);
  rawPhotoX.set(0);
  rawPhotoY.set(0);
};
</script>

<template>
  <section
    id="home"
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
    class="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden bg-grid-pattern px-4 pt-8 pb-12 transition-colors duration-300 sm:px-6 sm:pt-10 sm:pb-14 lg:px-8"
  >
    <!-- Soft Blue Decorative Ambient Glow (Tetap Diam agar GPU Ringan) -->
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
          <!-- Wrapper Parallax Kursor -->
          <motion.div :style="{ x: textX, y: textY }">
            <!-- Wrapper Animasi Masuk -->
            <motion.div
              :initial="{ opacity: 0, y: 32 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.75, delay: 0.1, ease: smoothEase }"
            >
              <span
                v-for="(line, index) in nameLines"
                :key="index"
                class="block whitespace-nowrap bg-gradient-to-b from-blue-600 via-blue-500 to-sky-500 bg-clip-text text-transparent dark:from-sky-300 dark:via-sky-400 dark:to-blue-500"
              >
                {{ line }}
              </span>
            </motion.div>
          </motion.div>
        </h1>

        <!-- Foreground Cutout Photo -->
        <motion.div
          :style="{ x: photoX, y: photoY }"
          class="pointer-events-none relative z-10 flex justify-center select-none"
        >
          <motion.img
            :initial="{ opacity: 0, y: 36 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.85, delay: 0.35, ease: smoothEase }"
            :src="avatarSrc"
            :alt="profile.name"
            @error="handleAvatarError"
            class="h-[clamp(320px,50svh,3700px)] w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_35px_rgba(15,23,42,0.18)] mask-b-from-75% mask-b-to-transparent sm:h-[clamp(320px,58svh,580px)] dark:drop-shadow-[0_24px_45px_rgba(2,6,23,0.65)]"
          />
        </motion.div>
      </div>

      <!-- CTA Buttons -->
      <motion.div
        :initial="{ opacity: 0, y: 24 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.7, delay: 0.65, ease: smoothEase }"
        class="relative z-20 -mt-5 flex flex-wrap items-center justify-center gap-3.5 sm:-mt-7 sm:gap-4"
      >
        <motion.a
          href="#projects"
          :whileHover="{ y: -2 }"
          :whileTap="{ scale: 0.97 }"
          :transition="springTransition"
          class="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors duration-300 hover:bg-blue-700 hover:shadow-blue-600/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/20 dark:hover:bg-sky-400"
        >
          {{ t.hero.viewProjects }}
          <Icon icon="ri:arrow-right-line" class="h-4 w-4" />
        </motion.a>

        <motion.a
          :href="profile.cvUrl?.[locale] || profile.cvUrl"
          target="_blank"
          rel="noopener noreferrer"
          :whileHover="{ y: -2 }"
          :whileTap="{ scale: 0.97 }"
          :transition="springTransition"
          class="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-colors duration-300 hover:border-blue-300 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
        >
          <Icon icon="ri:download-line" class="h-4 w-4" />
          {{ t.hero.downloadCv }}
        </motion.a>
      </motion.div>
    </div>
  </section>
</template>