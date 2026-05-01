<template>
  <header 
    class="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-6"
    :class="{ 'py-4 bg-theme-bg/85 backdrop-blur-md shadow-sm border-b border-theme-border/50': isScrolled }"
  >
    <div class="container flex justify-between items-center">
      <div class="font-heading text-2xl font-extrabold text-theme-main tracking-tight">
        <a href="#home">Daffa<span class="text-theme-accent">.</span></a>
      </div>
      <nav class="hidden md:flex gap-8">
        <a href="#home" class="text-base font-medium text-theme-main relative group hover:text-theme-accent transition-colors">
          Beranda
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-accent transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#about" class="text-base font-medium text-theme-main relative group hover:text-theme-accent transition-colors">
          Tentang
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-accent transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#projects" class="text-base font-medium text-theme-main relative group hover:text-theme-accent transition-colors">
          Proyek
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-accent transition-all duration-300 group-hover:w-full"></span>
        </a>
        <a href="#contact" class="text-base font-medium text-theme-main relative group hover:text-theme-accent transition-colors">
          Kontak
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-accent transition-all duration-300 group-hover:w-full"></span>
        </a>
      </nav>
      <div>
        <a href="#contact" class="btn btn-primary !py-2.5 !px-5 !text-sm">Hubungi Saya</a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
