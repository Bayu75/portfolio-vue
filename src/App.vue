<script setup>
import { ref, onMounted, watch } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Portfolio from './components/Portfolio.vue'
import Certificates from './components/Certificates.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'

const isDark = ref(false)

const applyTheme = (dark) => {
  const root = document.documentElement
  if (dark) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
}

onMounted(() => {
  try {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      isDark.value = true
    } else if (savedTheme === 'light') {
      isDark.value = false
    } else {
      isDark.value = document.documentElement.classList.contains('dark')
    }
  } catch {
    isDark.value = document.documentElement.classList.contains('dark')
  }
  applyTheme(isDark.value)
})

watch(isDark, (newValue) => {
  applyTheme(newValue)
  try {
    localStorage.setItem('theme', newValue ? 'dark' : 'light')
  } catch {
    // Ignore storage errors (e.g. private mode restrictions)
  }
})
</script>

<template>
  <div
    class="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100"
  >
    <!-- Pola Cahaya Bulat Berulang Full Halaman -->
    <div
      class="bg-glow-orbs pointer-events-none absolute inset-0 z-0 select-none"
      aria-hidden="true"
    ></div>

    <!-- Konten Utama Website -->
    <div class="relative z-10">
      <Navbar :is-dark="isDark" @toggle-theme="toggleTheme" />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  </div>
</template>
