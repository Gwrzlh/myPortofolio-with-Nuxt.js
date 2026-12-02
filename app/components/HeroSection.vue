<script setup lang="ts">
const heroStack = ['Laravel', 'Go (Golang)', 'REST API', 'Vue / Nuxt.js']
</script>

<template>
  <section id="home" class="relative min-h-[100svh] flex items-center pt-36 pb-14 md:pt-32 sm:pb-20 scroll-mt-36 md:scroll-mt-24">
    <div class="container grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">
      <!-- Left Content -->
      <div class="animate-fade-up text-center lg:text-left">
        <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full ios-glass text-xs sm:text-sm font-medium text-theme-main mb-6">
          <span class="h-2 w-2 rounded-full bg-theme-accent animate-pulse-soft" />
          <span>Software Engineer • Fullstack & Backend</span>
        </div>

        <h1 class="text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold tracking-tight mb-5 leading-[1.08] text-theme-main">
          Daffa Rizquloh<span class="text-theme-accent">.</span><br />
          <!-- <span class="bg-gradient-to-r from-theme-main via-theme-main to-theme-accent bg-clip-text text-transparent">
            Membangun Sistem yang Presisi.
          </span> -->
        </h1>

        <p class="text-base sm:text-lg text-theme-muted max-w-[560px] mx-auto lg:mx-0 mb-8 leading-relaxed">
          Software Engineer yang berfokus pada pengembangan aplikasi web berskala industri. Menggabungkan kekuatan ekosistem
          <strong class="font-semibold text-theme-main">Laravel</strong>, arsitektur
          <strong class="font-semibold text-theme-main">REST API</strong>, eksplorasi aktif
          <strong class="font-semibold text-theme-main">Go</strong>, serta antarmuka modern
          <strong class="font-semibold text-theme-main">Vue/Nuxt</strong> menjadi solusi digital yang aman, efisien, dan berdampak nyata.
        </p>

        <!-- Primary CTAs -->
        <div class="flex flex-wrap justify-center lg:justify-start gap-3.5 mb-9">
          <a href="#projects" class="btn btn-primary">
            <span>Lihat Proyek</span>
            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-none stroke-current" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </a>
          <a href="#about" class="btn btn-glass">
            Eksplorasi Keahlian
          </a>
        </div>

        <!-- Quick Interactive Tech Stack Strip -->
        <div class="ios-glass rounded-3xl p-4 sm:p-5 max-w-xl mx-auto lg:mx-0 text-left">
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-xs font-semibold uppercase tracking-wider text-theme-muted">
              Tech Stack Utama
            </span>
            <span class="text-[11px] text-theme-muted/85">
              Hover atau ketuk untuk info
            </span>
          </div>
          <TechStackGroup :items="heroStack" compact />
        </div>
      </div>

      <!-- Right Visual: iPhone-style Liquid Glass Profile Card -->
      <div class="flex justify-center items-center animate-fade-up [animation-delay:150ms]">
        <div class="relative w-full max-w-[330px] sm:max-w-[380px]">
          <!-- Soft ambient glow behind frame -->
          <div class="absolute -inset-4 rounded-[48px] bg-gradient-to-tr from-theme-accent/25 via-sky-300/20 to-indigo-300/25 blur-2xl -z-10" />

          <!-- iPhone Glass Frame -->
          <div class="relative ios-glass-strong rounded-[42px] p-3.5 shadow-glass-lg">
            <!-- Top iPhone Speaker/Dynamic Pill Accent -->
            <div class="mx-auto mb-3 h-5 w-24 rounded-full bg-black/85 flex items-center justify-between px-2.5">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span class="h-1.5 w-8 rounded-full bg-white/20" />
            </div>

            <!-- Portrait Container -->
            <div class="relative aspect-[4/4.3] w-full rounded-[30px] overflow-hidden bg-white/60">
              <img
                src="../assets/foto/fotoprofile.jpeg"
                alt="Foto Profil Daffa Rizquloh"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              <!-- Bottom Glass Nameplate inside portrait -->
              <div class="absolute bottom-3 inset-x-3 rounded-2xl ios-glass-dark px-4 py-2.5 text-white flex items-center justify-between">
                <div>
                  <p class="text-xs sm:text-sm font-semibold leading-tight">Daffa Rizquloh</p>
                  <p class="text-[11px] text-white/70">Subang, Indonesia</p>
                </div>
                <span class="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white">
                  Fullstack
                </span>
              </div>
            </div>
          </div>

          <!-- Floating Glass Widget 1 (Top Right) -->
         <!-- <div class="hidden sm:flex items-center gap-2.5 absolute -top-4 -right-6 rounded-2xl ios-glass-strong px-3.5 py-2.5 shadow-glass animate-float">
            <div class="h-8 w-8 rounded-xl bg-theme-accent/15 text-theme-accent flex items-center justify-center font-bold text-sm">
              #1
            </div>
            <div>
              <p class="text-xs font-bold text-theme-main leading-tight">Juara 1 Inovasi</p>
              <p class="text-[11px] text-theme-muted">Subang Innovation Fest</p>
            </div>
          </div> --!>

          <!-- Floating Glass Widget 2 (Bottom Left) -->
          <div class="hidden sm:flex items-center gap-2.5 absolute -bottom-4 -left-6 rounded-2xl ios-glass-strong px-3.5 py-2.5 shadow-glass animate-float [animation-delay:1.5s]">
            <div class="h-8 w-8 rounded-xl bg-sky-500/15 text-sky-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" class="w-4 h-4 fill-none stroke-current" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p class="text-xs font-bold text-theme-main leading-tight">End-to-End</p>
              <p class="text-[11px] text-theme-muted">Arsitektur hingga Server</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
