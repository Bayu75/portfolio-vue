<script setup>
import { ref, computed } from "vue";
import { projects, projectCategories } from "../data/portfolio";

const activeCategory = ref("All");
const failedImages = ref({});

const filteredProjects = computed(() => {
  if (activeCategory.value === "All") {
    return projects;
  }
  return projects.filter((project) => {
    if (Array.isArray(project.categories)) {
      return project.categories.includes(activeCategory.value);
    }
    return project.category === activeCategory.value;
  });
});

const getCategoryCount = (category) => {
  if (category === "All") return projects.length;
  return projects.filter((project) => {
    if (Array.isArray(project.categories)) {
      return project.categories.includes(category);
    }
    return project.category === category;
  }).length;
};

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
    class="scroll-mt-16 py-20 sm:py-24 transition-colors duration-300"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Header & Filter Tabs -->
      <div
        class="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div class="max-w-xl">
          <span
            class="inline-block py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
          >
            Portofolio Pilihan
          </span>
          <h2
            class="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
          >
            Proyek yang Pernah Dibangun
          </h2>
          <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
            Beberapa studi kasus aplikasi web dan eksplorasi antarmuka yang saya
            kerjakan.
          </p>
        </div>

        <!-- Category Filter Tabs -->
        <div
          class="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900"
          role="tablist"
          aria-label="Filter kategori proyek"
        >
          <button
            v-for="category in projectCategories"
            :key="category"
            type="button"
            role="tab"
            :aria-selected="activeCategory === category"
            @click="activeCategory = category"
            class="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer"
            :class="
              activeCategory === category
                ? 'bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
            "
          >
            <span>{{ category }}</span>
            <span
              class="rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none"
              :class="
                activeCategory === category
                  ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
              "
            >
              {{ getCategoryCount(category) }}
            </span>
          </button>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:shadow-xl hover:shadow-blue-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-500/50 dark:hover:shadow-sky-500/5"
        >
          <!-- Project Preview Image -->
          <div
            class="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800"
          >
            <img
              :src="getImageSrc(project)"
              :alt="`Pratinjau proyek ${project.title}`"
              @error="handleImageError(project.id)"
              loading="lazy"
              class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <span
                v-for="cat in project.categories"
                :key="cat"
                class="rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md"
              >
                {{ cat }}
              </span>
            </div>
          </div>

          <!-- Project Content -->
          <div class="flex flex-1 flex-col p-6">
            <h3
              class="font-display text-lg font-bold text-slate-900 transition-colors duration-200 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-sky-400"
            >
              {{ project.title }}
            </h3>
            <p
              class="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {{ project.description }}
            </p>

            <!-- Tech Stack Badges -->
            <div class="mt-5 flex flex-wrap gap-2">
              <span
                v-for="tech in project.tech"
                :key="tech"
                class="rounded-lg border border-blue-100 bg-blue-50/70 px-2.5 py-1 text-xs font-medium text-blue-700 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Action Links -->
            <div
              class="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800"
            >
              <a
                v-if="project.demoUrl"
                :href="project.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Live Demo</span>
                <svg
                  class="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                  />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" x2="21" y1="14" y2="3" />
                </svg>
              </a>

              <a
                v-if="project.url"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Live</span>
                <svg
                  class="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                  />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" x2="21" y1="14" y2="3" />
                </svg>
              </a>

              <a
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
              >
                <svg
                  class="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
