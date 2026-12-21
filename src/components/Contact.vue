<script setup>
import { reactive, ref } from "vue";
import { profile } from "../data/portfolio";

const form = reactive({
  name: "",
  email: "",
  message: "",
});

const errors = reactive({
  name: "",
  email: "",
  message: "",
});

const isSubmitted = ref(false);
const copiedEmail = ref(false);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = () => {
  let valid = true;
  errors.name = "";
  errors.email = "";
  errors.message = "";

  if (!form.name.trim()) {
    errors.name = "Nama wajib diisi.";
    valid = false;
  } else if (form.name.trim().length < 2) {
    errors.name = "Nama minimal 2 karakter.";
    valid = false;
  }

  if (!form.email.trim()) {
    errors.email = "Email wajib diisi.";
    valid = false;
  } else if (!emailRegex.test(form.email.trim())) {
    errors.email = "Format email tidak valid.";
    valid = false;
  }

  if (!form.message.trim()) {
    errors.message = "Pesan wajib diisi.";
    valid = false;
  } else if (form.message.trim().length < 10) {
    errors.message = "Pesan minimal 10 karakter.";
    valid = false;
  }

  return valid;
};

const handleSubmit = () => {
  isSubmitted.value = false;
  if (!validateForm()) return;

  isSubmitted.value = true;
  form.name = "";
  form.email = "";
  form.message = "";
};

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profile.socials.email);
    copiedEmail.value = true;
    setTimeout(() => {
      copiedEmail.value = false;
    }, 2000);
  } catch {
    copiedEmail.value = false;
  }
};
</script>

<template>
  <section
    id="contact"
    class="scroll-mt-16 border-t border-slate-200/70 bg-white/50 py-20 sm:py-24 transition-colors duration-300 dark:border-slate-800/70 dark:bg-slate-900/30"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mx-auto mb-12 max-w-2xl text-center">
        <span
          class="inline-block py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400"
        >
          Hubungi Saya
        </span>
        <h2
          class="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100"
        >
          Mari Berkolaborasi
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          Terbuka untuk diskusi proyek web, kesempatan magang, maupun kolaborasi
          pengembangan produk digital.
        </p>
      </div>

      <div class="grid gap-8 lg:grid-cols-12">
        <!-- Collaboration CTA & Direct Links -->
        <div
          class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-colors duration-300 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <h3
              class="font-display text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              Punya ide proyek menarik?
            </h3>
            <p
              class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
            >
              Jangan ragu untuk menghubungi saya melalui formulir di samping
              atau langsung lewat kanal di bawah ini. Saya biasanya membalas
              dalam 1&times;24 jam.
            </p>

            <div class="mt-8 space-y-3">
              <!-- GitHub -->
              <a
                :href="profile.socials.github"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-500/50 dark:hover:bg-sky-500/5"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm transition-colors duration-200 group-hover:text-blue-600 dark:bg-slate-900 dark:text-slate-200 dark:group-hover:text-sky-400"
                >
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                    />
                  </svg>
                </div>
                <div class="min-w-0">
                  <p
                    class="text-xs font-medium text-slate-500 dark:text-slate-400"
                  >
                    GitHub
                  </p>
                  <p
                    class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100"
                  >
                    {{ profile.socials.githubLabel }}
                  </p>
                </div>
              </a>

              <!-- LinkedIn -->
              <a
                :href="profile.socials.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-500/50 dark:hover:bg-sky-500/5"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm transition-colors duration-200 group-hover:text-blue-600 dark:bg-slate-900 dark:text-slate-200 dark:group-hover:text-sky-400"
                >
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                    />
                  </svg>
                </div>
                <div class="min-w-0">
                  <p
                    class="text-xs font-medium text-slate-500 dark:text-slate-400"
                  >
                    LinkedIn
                  </p>
                  <p
                    class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100"
                  >
                    {{ profile.socials.linkedinLabel }}
                  </p>
                </div>
              </a>

              <!-- Email -->
              <div
                class="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <a
                  :href="`mailto:${profile.socials.email}`"
                  class="group flex min-w-0 items-center gap-4"
                >
                  <div
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm transition-colors duration-200 group-hover:text-blue-600 dark:bg-slate-900 dark:text-slate-200 dark:group-hover:text-sky-400"
                  >
                    <svg
                      class="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <p
                      class="text-xs font-medium text-slate-500 dark:text-slate-400"
                    >
                      Email
                    </p>
                    <p
                      class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100"
                    >
                      {{ profile.socials.email }}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  @click="copyEmail"
                  class="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400 cursor-pointer"
                >
                  {{ copiedEmail ? "Tersalin!" : "Salin" }}
                </button>
              </div>
            </div>
          </div>

          <div
            class="mt-8 flex items-center gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400"
          >
            <svg
              class="h-4 w-4 text-blue-600 dark:text-sky-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span
              >Berdomisili di {{ profile.location }} &bull; Terbuka untuk kerja
              remote</span
            >
          </div>
        </div>

        <!-- Contact Form -->
        <div
          class="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-colors duration-300 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
        >
          <form @submit.prevent="handleSubmit" novalidate class="space-y-5">
            <!-- Success Banner -->
            <div
              v-if="isSubmitted"
              class="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
              role="status"
            >
              <svg
                class="mt-0.5 h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <div>
                <p class="font-semibold">Pesan berhasil dikirim (Simulasi)!</p>
                <p class="mt-0.5 text-xs opacity-90">
                  Terima kasih telah menghubungi saya. Pesan Anda telah
                  tervalidasi dan siap dihubungkan ke layanan email/backend.
                </p>
              </div>
            </div>

            <!-- Name -->
            <div>
              <label
                for="contact-name"
                class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Nama
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                placeholder="Masukkan nama Anda"
                class="w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors duration-200 placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950"
                :class="
                  errors.name
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/60'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-800 dark:focus:border-sky-400 dark:focus:ring-sky-500/20'
                "
              />
              <p
                v-if="errors.name"
                class="mt-1.5 text-xs text-red-600 dark:text-red-400"
              >
                {{ errors.name }}
              </p>
            </div>

            <!-- Email -->
            <div>
              <label
                for="contact-email"
                class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Email
              </label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                placeholder="nama@email.com"
                class="w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors duration-200 placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950"
                :class="
                  errors.email
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/60'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-800 dark:focus:border-sky-400 dark:focus:ring-sky-500/20'
                "
              />
              <p
                v-if="errors.email"
                class="mt-1.5 text-xs text-red-600 dark:text-red-400"
              >
                {{ errors.email }}
              </p>
            </div>

            <!-- Message -->
            <div>
              <label
                for="contact-message"
                class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Pesan
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="5"
                placeholder="Ceritakan singkat tentang proyek atau kebutuhan kolaborasi Anda..."
                class="w-full resize-none rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors duration-200 placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950"
                :class="
                  errors.message
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/60'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-800 dark:focus:border-sky-400 dark:focus:ring-sky-500/20'
                "
              ></textarea>
              <p
                v-if="errors.message"
                class="mt-1.5 text-xs text-red-600 dark:text-red-400"
              >
                {{ errors.message }}
              </p>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 sm:w-auto dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/20 dark:hover:bg-sky-400 cursor-pointer"
            >
              <span>Kirim Pesan</span>
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
