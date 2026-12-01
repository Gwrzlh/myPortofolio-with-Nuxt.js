<script setup lang="ts">
import { CORE_TECH_GROUPS } from '~/data/techStack'

const competencies = [
  {
    title: 'Backend & API Engineering',
    desc: 'Merancang arsitektur server dengan Laravel, CodeIgniter 4, Go, dan REST API yang terstruktur, cepat, serta aman.',
    badge: 'Core',
  },
  {
    title: 'System & Database Design',
    desc: 'Menyusun Flowchart, Entity-Relationship Diagram (ERD), dan normalisasi basis data agar integritas data terjaga.',
    badge: 'Architecture',
  },
  {
    title: 'Modern Frontend & UI/UX',
    desc: 'Membangun antarmuka responsif dan intuitif menggunakan Vue/Nuxt.js, React, dan Tailwind CSS.',
    badge: 'Interface',
  },
  {
    title: 'Security & Server Deploy',
    desc: 'Implementasi Activity Log, verifikasi SMTP Email, validasi berlapis, hingga deployment langsung ke Linux Server.',
    badge: 'Ops',
  },
]

const milestones = [
  {
    year: '2026',
    title: 'SmartinApp — Uji Kompetensi Kejuruan',
    place: 'SMKN 1 Subang',
    role: 'System Architect & Fullstack Developer',
    note: 'Merancang sistem manajemen kursus end-to-end mulai dari ERD, UI/UX, hingga digitalisasi administrasi & pembayaran.',
  },
  {
    year: '2025',
    title: 'Magang Industri — Tracer Study POLBAN',
    place: 'Politeknik Negeri Bandung',
    role: 'Team Leader & Fullstack Developer',
    note: 'Membangun ulang platform pelacakan alumni dengan CodeIgniter 4, Activity Log, SMTP reset password, dan deploy ke Linux Server.',
  },
  {
    year: '2025',
    title: 'Juara 1 Inovasi Digital — BUTAGI',
    place: 'Subang Innovation Festival • BP4D Kab. Subang',
    role: 'Team Leader & Fullstack Developer',
    note: 'Menghadirkan buku tamu digital berbasis QR-Code, verifikasi foto real-time, tanda tangan digital, dan chatbot FAQ.',
  },
]
</script>

<template>
  <section id="about" class="py-20 sm:py-28 scroll-mt-32 md:scroll-mt-24">
    <div class="container space-y-20">
      <!-- Section Heading -->
      <div class="max-w-2xl">
        <span class="ios-badge mb-4">Profil & Kompetensi</span>
        <h2 class="text-3xl sm:text-4xl font-extrabold mb-4">
          Keahlian Terstruktur dari Arsitektur hingga Produksi
        </h2>
        <p class="text-base sm:text-lg text-theme-muted leading-relaxed">
          Lulusan Rekayasa Perangkat Lunak dengan dedikasi membangun sistem digital yang efisien, aman, dan mudah digunakan. Berawal dari fondasi kuat pada PHP & Laravel, saya terus memperluas kapabilitas ke Go dan ekosistem frontend modern.
        </p>
      </div>

      <!-- Bento Grid: Competencies + Experience Timeline -->
      <div class="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6">
        <!-- Left: 4 Core Competency Glass Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            v-for="item in competencies"
            :key="item.title"
            class="ios-glass rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-lg flex flex-col justify-between"
          >
            <div>
              <span class="inline-block rounded-full bg-theme-accent-light text-theme-accent px-3 py-1 text-[11px] font-semibold mb-4">
                {{ item.badge }}
              </span>
              <h3 class="text-lg font-bold text-theme-main mb-2">{{ item.title }}</h3>
              <p class="text-sm text-theme-muted leading-relaxed">{{ item.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Right: Achievement & Experience Timeline -->
        <div class="flex flex-col gap-4">
          <!-- Highlight Banner -->
          <div class="ios-glass-dark rounded-[28px] p-6 text-white flex items-center justify-between gap-4">
            <div>
              <p class="text-xs uppercase tracking-widest text-white/60 mb-1">Pencapaian Utama</p>
              <h3 class="text-xl sm:text-2xl font-bold text-white">Juara 1 Inovasi Digital</h3>
              <p class="text-sm text-white/75 mt-1">Subang Innovation Festival • Proyek BUTAGI</p>
            </div>
            <div class="h-12 w-12 shrink-0 rounded-2xl bg-theme-accent/20 border border-theme-accent/40 flex items-center justify-center text-theme-accent font-extrabold text-lg">
              1st
            </div>
          </div>

          <!-- Timeline Glass List -->
          <div class="ios-glass rounded-[28px] p-6 space-y-5 flex-grow">
            <h3 class="text-base font-bold text-theme-main">Rekam Jejak & Pengalaman</h3>
            <div class="space-y-4">
              <div
                v-for="m in milestones"
                :key="m.title"
                class="relative pl-5 border-l border-black/10"
              >
                <span class="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-theme-accent ring-4 ring-white/80" />
                <div class="flex flex-wrap items-center gap-2 mb-0.5">
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-black/[0.06] text-theme-main">{{ m.year }}</span>
                  <span class="text-xs font-medium text-theme-muted">{{ m.place }}</span>
                </div>
                <p class="text-sm font-bold text-theme-main">{{ m.title }}</p>
                <p class="text-xs font-medium text-theme-accent mb-1">{{ m.role }}</p>
                <p class="text-xs text-theme-muted leading-relaxed">{{ m.note }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Part B: Interactive Tech Stack Showcase -->
      <div id="tech-stack" class="pt-4 scroll-mt-36 md:scroll-mt-28">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span class="ios-badge mb-3">Ekosistem Teknologi</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold">Tech Stack yang Saya Gunakan</h3>
          </div>
          <p class="inline-flex items-center gap-2 rounded-full ios-glass-subtle px-4 py-2 text-xs font-medium text-theme-muted self-start sm:self-auto">
            <span class="h-2 w-2 rounded-full bg-theme-accent" />
            Arahkan kursor atau ketuk badge untuk penjelasan
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div
            v-for="group in CORE_TECH_GROUPS"
            :key="group.title"
            class="ios-glass rounded-[28px] p-6 flex flex-col justify-between overflow-visible"
          >
            <div class="mb-5">
              <h4 class="text-lg font-bold text-theme-main mb-1">{{ group.title }}</h4>
              <p class="text-xs text-theme-muted leading-relaxed">{{ group.subtitle }}</p>
            </div>
            <TechStackGroup :items="group.items" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
