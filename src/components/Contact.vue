<script setup>
import { reactive, ref, onUnmounted } from "vue";
import { Icon } from "@iconify/vue";
import { motion } from "motion-v";
import { profile } from "../data/portfolio";
import { useLanguage } from "../composables/useLanguage";

const { locale, t } = useLanguage();

const smoothEase = [0.25, 1, 0.5, 1];
const springTransition = { type: "spring", stiffness: 400, damping: 25 };
const inViewConfig = { once: true, amount: 0.2 };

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

const isLoading = ref(false);
const copiedEmail = ref(false);

// State Toast Notification
const toast = reactive({
  show: false,
  type: "success", // 'success' | 'error'
  title: "",
  message: "",
});

let toastTimer = null;

const triggerToast = (type, title, message, duration = 4500) => {
  if (toastTimer) clearTimeout(toastTimer);

  toast.type = type;
  toast.title = title;
  toast.message = message;
  toast.show = true;

  toastTimer = setTimeout(() => {
    toast.show = false;
  }, duration);
};

const closeToast = () => {
  if (toastTimer) clearTimeout(toastTimer);
  toast.show = false;
};

onUnmounted(() => {
  if (toastTimer) clearTimeout(toastTimer);
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = () => {
  let valid = true;
  errors.name = "";
  errors.email = "";
  errors.message = "";

  const errText = t.value.contact.errors;

  if (!form.name.trim()) {
    errors.name = errText.nameRequired;
    valid = false;
  } else if (form.name.trim().length < 2) {
    errors.name = errText.nameMin;
    valid = false;
  }

  if (!form.email.trim()) {
    errors.email = errText.emailRequired;
    valid = false;
  } else if (!emailRegex.test(form.email.trim())) {
    errors.email = errText.emailInvalid;
    valid = false;
  }

  if (!form.message.trim()) {
    errors.message = errText.messageRequired;
    valid = false;
  } else if (form.message.trim().length < 10) {
    errors.message = errText.messageMin;
    valid = false;
  }

  return valid;
};

const getFormattedDateTime = () => {
  const now = new Date();
  const datePart = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Makassar",
  }).format(now);

  const timePart = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Makassar",
  }).format(now);

  return `${datePart}, ${timePart.replace(/\./g, ":")} WITA`;
};

const handleSubmit = async () => {
  if (!validateForm()) return;

  const toastText = t.value.contact.toast;

  isLoading.value = true;
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
        sentAt: getFormattedDateTime(),
      }),
    });

    const result = await response.json();
    if (response.ok && result.ok) {
      form.name = "";
      form.email = "";
      form.message = "";
      triggerToast("success", toastText.successTitle, toastText.successMsg);
    } else {
      triggerToast("error", toastText.errorTitle, toastText.errorMsg);
    }
  } catch {
    triggerToast("error", toastText.networkTitle, toastText.networkMsg);
  } finally {
    isLoading.value = false;
  }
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
    class="scroll-mt-16 overflow-x-clip py-20 transition-colors duration-300 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Header -->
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
          {{ t.contact.badge }}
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
          {{ t.contact.title }}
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
          {{ t.contact.subtitle }}
        </motion.p>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <!-- Collaboration CTA & Direct Links -->
        <motion.div
          :initial="{ opacity: 0, y: 40 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.85, delay: 0.15, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="min-w-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div class="min-w-0">
            <h3
              class="font-display text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              {{ t.contact.cardTitle }}
            </h3>
            <p
              class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {{ t.contact.cardDesc }}
            </p>

            <div class="mt-8 space-y-3">
              <!-- GitHub -->
              <motion.a
                :href="profile.socials.github"
                target="_blank"
                rel="noopener noreferrer"
                :whileHover="{ y: -2 }"
                :whileTap="{ scale: 0.98 }"
                :transition="springTransition"
                class="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 transition-colors duration-200 hover:border-blue-400 hover:bg-blue-50/40 sm:gap-4 sm:p-4 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-500/50 dark:hover:bg-sky-500/5"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm transition-colors duration-200 group-hover:text-blue-600 dark:bg-slate-900 dark:text-slate-200 dark:group-hover:text-sky-400"
                >
                  <Icon icon="ri:github-fill" class="h-5 w-5" />
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                    GitHub
                  </p>
                  <p class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {{ profile.socials.githubLabel }}
                  </p>
                </div>
              </motion.a>

              <!-- LinkedIn -->
              <motion.a
                :href="profile.socials.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                :whileHover="{ y: -2 }"
                :whileTap="{ scale: 0.98 }"
                :transition="springTransition"
                class="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 transition-colors duration-200 hover:border-blue-400 hover:bg-blue-50/40 sm:gap-4 sm:p-4 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-500/50 dark:hover:bg-sky-500/5"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm transition-colors duration-200 group-hover:text-blue-600 dark:bg-slate-900 dark:text-slate-200 dark:group-hover:text-sky-400"
                >
                  <Icon icon="ri:linkedin-fill" class="h-5 w-5" />
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </p>
                  <p class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {{ profile.socials.linkedinLabel }}
                  </p>
                </div>
              </motion.a>

              <!-- Email -->
              <div
                class="flex items-center justify-between gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 sm:gap-3 sm:p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <a
                  :href="`mailto:${profile.socials.email}`"
                  class="group flex min-w-0 flex-1 items-center gap-3.5 sm:gap-4"
                >
                  <div
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-800 shadow-sm transition-colors duration-200 group-hover:text-blue-600 dark:bg-slate-900 dark:text-slate-200 dark:group-hover:text-sky-400"
                  >
                    <Icon icon="ri:mail-line" class="h-5 w-5" />
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p class="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {{ profile.socials.email }}
                    </p>
                  </div>
                </a>

                <motion.button
                  type="button"
                  @click="copyEmail"
                  :whileHover="{ scale: 1.03 }"
                  :whileTap="{ scale: 0.95 }"
                  :transition="springTransition"
                  class="shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                >
                  {{ copiedEmail ? t.contact.copiedBtn : t.contact.copyBtn }}
                </motion.button>
              </div>
            </div>
          </div>

          <div
            class="mt-8 flex items-center gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400"
          >
            <Icon
              icon="ri:map-pin-line"
              class="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400"
            />
            <span>
              {{
                locale === "id"
                  ? `Berdomisili di ${profile.location?.[locale] || profile.location}`
                  : `Based in ${profile.location?.[locale] || profile.location}`
              }}
              &bull; {{ t.contact.availability }}
            </span>
          </div>
        </motion.div>

        <!-- Contact Form -->
        <motion.div
          :initial="{ opacity: 0, y: 40 }"
          :whileInView="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.85, delay: 0.28, ease: smoothEase },
          }"
          :inViewOptions="inViewConfig"
          class="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
        >
          <form @submit.prevent="handleSubmit" novalidate class="space-y-5">
            <!-- Name -->
            <div>
              <label
                for="contact-name"
                class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                {{ t.contact.nameLabel }}
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                :placeholder="t.contact.namePlaceholder"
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
                {{ t.contact.emailLabel }}
              </label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                :placeholder="locale === 'id' ? 'nama@email.com' : 'name@email.com'"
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
                {{ t.contact.messageLabel }}
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="5"
                :placeholder="t.contact.messagePlaceholder"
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
            <motion.button
              type="submit"
              :disabled="isLoading"
              :whileHover="isLoading ? {} : { y: -2 }"
              :whileTap="isLoading ? {} : { scale: 0.97 }"
              :transition="springTransition"
              class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors duration-300 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/20 dark:hover:bg-sky-400"
            >
              <span>{{ isLoading ? t.contact.sendingBtn : t.contact.submitBtn }}</span>
              <Icon icon="ri:send-plane-line" class="h-4 w-4" />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>

    <!-- Floating Toast Notification (Atas di Mobile, Bawah Kanan di Desktop) -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="-translate-y-4 opacity-0 sm:translate-y-4 sm:translate-x-4"
        enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="translate-y-0 opacity-100 sm:translate-x-0"
        leave-to-class="-translate-y-4 opacity-0 sm:translate-y-4 sm:translate-x-4"
      >
        <div
          v-if="toast.show"
          role="status"
          aria-live="polite"
          class="fixed inset-x-4 top-20 z-50 flex items-start gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-6 sm:w-96"
          :class="
            toast.type === 'success'
              ? 'border-emerald-300/80 bg-emerald-50/95 text-slate-700 shadow-emerald-950/10 dark:border-emerald-500/40 dark:bg-emerald-950/90 dark:text-slate-300'
              : 'border-red-300/80 bg-red-50/95 text-slate-700 shadow-red-950/10 dark:border-red-500/40 dark:bg-red-950/90 dark:text-slate-300'
          "
        >
          <!-- Status Icon -->
          <div
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            :class="
              toast.type === 'success'
                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                : 'bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400'
            "
          >
            <Icon
              :icon="
                toast.type === 'success'
                  ? 'ri:checkbox-circle-line'
                  : 'ri:error-warning-line'
              "
              class="h-5 w-5"
            />
          </div>

          <!-- Text -->
          <div class="min-w-0 flex-1 pt-0.5">
            <p class="font-display text-sm font-bold">
              {{ toast.title }}
            </p>
            <p class="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {{ toast.message }}
            </p>
          </div>

          <!-- Close Button -->
          <button
            type="button"
            @click="closeToast"
            :aria-label="locale === 'id' ? 'Tutup notifikasi' : 'Close notification'"
            class="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <Icon icon="ri:close-line" class="h-4 w-4" />
          </button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>