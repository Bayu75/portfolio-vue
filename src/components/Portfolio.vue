<script setup>
import { ref, computed } from "vue";
import { Icon } from "@iconify/vue";
import { motion, AnimatePresence } from "motion-v";
import { projects } from "../data/portfolio";
import { useLanguage } from "../composables/useLanguage";

const { locale, t } = useLanguage();

const activeCategory = ref("ALL");
const failedImages = ref({});

const smoothEase = [0.25, 1, 0.5, 1];
const springTransition = { type: "spring", stiffness: 400, damping: 25 };
const inViewConfig = { once: true, amount: 0.25 };

const categories = computed(() => {
  const uniqueCategories = new Set();
  projects.forEach((project) => {
    if (Array.isArray(project.categories)) {
      project.categories.forEach((cat) => uniqueCategories.add(cat));
    }
  });
  return ["ALL", ...uniqueCategories];
});

const filteredProjects = computed(() => {
  if (activeCategory.value === "ALL") {
    return projects;
  }
  return projects.filter((project) =>
    project.categories?.includes(activeCategory.value)
  );
});

const getImageSrc = (project) => {
  return failedImages.value[project.id] ? project.fallbackImage : project.image;
};

const handleImageError = (projectId) => {
  failedImages.value = {
    ...failedImages.value,
    [projectId]: true,
  };
};
</script>

<template>
  <section
    id="projects"
    class="scroll-mt-16 py-20 transition-colors duration-300 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading & Category Filter -->
      <div
        class="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <motion.div
          :initial="{ opacity: 0, y: 40 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.85, delay: 0.1, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="max-w-2xl"
        >
          <span
            class="inline-block py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
          >
            {{ t.projects?.badge || "Portofolio Pilihan" }}
          </span>
          <h2
            class="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
          >
            {{ t.projects?.title || "Proyek yang Pernah Dibangun" }}
          </h2>
          <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
            {{
              t.projects?.subtitle ||
              "Beberapa studi kasus aplikasi web dan eksplorasi antarmuka yang saya kerjakan."
            }}
          </p>
        </motion.div>

        <!-- Category Filter Buttons -->
        <div
          class="flex flex-wrap gap-2"
          role="tablist"
          :aria-label="
            locale === 'id'
              ? 'Filter kategori proyek'
              : 'Filter project categories'
          "
        >
          <motion.button
            v-for="(category, index) in categories"
            :key="category"
            :initial="{ opacity: 0, y: 24 }"
            :whileInView="{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.65,
                delay: Math.min(0.7, 0.2 + index * 0.08),
                ease: smoothEase,
              },
            }"
            :inViewOptions="inViewConfig"
            :whileHover="{ y: -2 }"
            :whileTap="{ scale: 0.96 }"
            :transition="springTransition"
            type="button"
            role="tab"
            :aria-selected="activeCategory === category"
            @click="activeCategory = category"
            class="cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200"
            :class="
              activeCategory === category
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20 dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/20'
                : 'bg-slate-200/70 text-slate-700 hover:bg-blue-50 hover:text-blue-600 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-sky-500/15 dark:hover:text-sky-400'
            "
          >
            {{
              category === "ALL"
                ? t.projects?.allCategory || "Semua"
                : category
            }}
          </motion.button>
        </div>
      </div>

      <!-- Projects Alternating Vertical List (Borderless) -->
      <div class="flex flex-col gap-14 lg:gap-20">
        <AnimatePresence mode="popLayout">
          <motion.article
            v-for="(project, index) in filteredProjects"
            :key="project.id"
            layout
            :initial="{ opacity: 0, y: 48 }"
            :whileInView="{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.9,
                delay: 0.15 + Math.min(index * 0.1, 0.3),
                ease: smoothEase,
              },
            }"
            :exit="{
              opacity: 0,
              y: -16,
              transition: { duration: 0.3, ease: smoothEase },
            }"
            :inViewOptions="inViewConfig"
            :class="index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'"
            class="group flex flex-col items-center gap-6 lg:gap-12"
          >
            <!-- Project Preview Image -->
            <div
              class="relative aspect-16/9 w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm lg:w-1/2 dark:bg-slate-800"
            >
              <img
                :src="getImageSrc(project)"
                :alt="
                  locale === 'id'
                    ? `Pratinjau proyek ${project.title}`
                    : `Preview of ${project.title} project`
                "
                @error="handleImageError(project.id)"
                loading="lazy"
                class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <!-- Project Content -->
            <div class="flex w-full flex-col justify-center lg:w-1/2">
              <!-- Project Categories -->
              <div
                v-if="project.categories?.length"
                class="mb-2.5 flex flex-wrap items-center gap-1.5"
              >
                <span
                  v-for="cat in project.categories"
                  :key="cat"
                  class="rounded-full border border-slate-200/80 bg-slate-100/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300"
                >
                  {{ cat }}
                </span>
              </div>

              <!-- Project Title -->
              <h3
                class="font-display text-xl font-bold text-slate-900 transition-colors duration-200 group-hover:text-blue-600 sm:text-2xl dark:text-slate-100 dark:group-hover:text-sky-400"
              >
                {{ project.title }}
              </h3>

              <!-- Project Role -->
              <div
                v-if="project.role"
                class="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:text-sm dark:text-slate-300"
              >
                <Icon
                  :icon="project.isTeam ? 'ri:team-line' : 'ri:user-line'"
                  class="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400"
                />
                <span>{{ project.role?.[locale] || project.role }}</span>
              </div>

              <!-- Project Description -->
              <p
                class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400"
              >
                {{ project.description?.[locale] || project.description }}
              </p>

              <!-- Tech Stack Badges -->
              <div class="mt-5 flex flex-wrap gap-2">
                <span
                  v-for="tech in project.tech"
                  :key="tech"
                  class="rounded-lg bg-blue-50/80 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-sky-500/10 dark:text-sky-300"
                >
                  {{ tech }}
                </span>
              </div>

              <!-- Action Links -->
              <div class="mt-7 flex flex-wrap items-center gap-3">
                <motion.a
                  v-if="project.demoUrl"
                  :href="project.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  :whileHover="{ y: -2 }"
                  :whileTap="{ scale: 0.97 }"
                  :transition="springTransition"
                  class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-blue-700 sm:flex-initial dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>{{ t.projects?.liveDemo || "Live Demo" }}</span>
                  <Icon icon="ri:external-link-line" class="h-3.5 w-3.5" />
                </motion.a>

                <motion.a
                  v-if="project.url"
                  :href="project.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  :whileHover="{ y: -2 }"
                  :whileTap="{ scale: 0.97 }"
                  :transition="springTransition"
                  class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-blue-700 sm:flex-initial dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>Live</span>
                  <Icon icon="ri:external-link-line" class="h-3.5 w-3.5" />
                </motion.a>

                <motion.a
                  v-if="project.repoUrl"
                  :href="project.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  :whileHover="{ y: -2 }"
                  :whileTap="{ scale: 0.97 }"
                  :transition="springTransition"
                  class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 sm:flex-initial dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                >
                  <Icon icon="ri:github-fill" class="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </motion.a>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  </section>
</template>