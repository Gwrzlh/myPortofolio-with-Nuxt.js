<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import butagiImg from '~/assets/foto/butagi.jpeg'
import polbanImg from '~/assets/foto/projectpolban.png'
import smartinImg from '~/assets/foto/smartin.png'

interface ProjectItem {
  id: number
  title: string
  client: string
  type: string
  role: string
  year: string
  image: string
  tags: string[]
  shortDescription: string
  problem: string
  solution: string
  impact: string
  link: string
}

const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'BUTAGI (Sistem Informasi Buku Tamu Digital)',
    client: 'BP4D Kab. Subang',
    type: 'Proyek Tim',
    role: 'Team Leader & Fullstack Developer',
    year: '2025',
    image: butagiImg,
    tags: ['Laravel', 'QR-Code', 'Chatbot', 'Real-time', 'Fullstack'],
    shortDescription:
      'Sistem registrasi tamu digital berbasis QR-Code dengan validasi keamanan real-time dan integrasi chatbot untuk instansi pemerintah.',
    problem:
      'Sistem registrasi tamu tradisional di instansi pemerintah lambat, rentan terhadap kehilangan data fisik, dan kurang interaktif bagi pengunjung. Melalui observasi, tim saya mengidentifikasi kebutuhan kritis akan solusi pengarsipan digital yang aman, cepat, dan terpusat.',
    solution:
      'Untuk mengatasi hal ini, saya merancang BUTAGI. Saya mengintegrasikan fitur "Registrasi Cepat" berbasis QR-Code untuk memangkas waktu antrean secara signifikan. Untuk memastikan keamanan tingkat tinggi bagi tamu VIP/formal, saya mengimplementasikan sistem validasi berlapis menggunakan tangkapan foto real-time dan tanda tangan digital. Selain itu, saya mengembangkan chatbot interaktif untuk mengotomatisasi pertanyaan umum (FAQ) instansi.',
    impact:
      'Proyek inisiatif kelompok ini memenangkan Juara 1 Inovasi Digital di Subang Innovation Festival. Proyek ini secara drastis meningkatkan keterampilan rekayasa backend saya (Laravel) dan mengajarkan saya cara memimpin tim sekaligus merancang antarmuka yang ramah pengguna, yang dapat diakses oleh pengunjung dari segala usia.',
    link: 'https://github.com/milajah280727/BUTAGI',
  },
  {
    id: 2,
    title: 'Tracer Study POLBAN (Sistem Pelacakan Alumni)',
    client: 'Politeknik Negeri Bandung',
    type: 'Proyek Tim',
    role: 'Team Leader & Fullstack Developer',
    year: '2025',
    image: polbanImg,
    tags: ['CodeIgniter 4', 'Linux Server', 'SMTP Email', 'Security'],
    shortDescription:
      'Platform pelacakan alumni dengan kuesioner dinamis, activity log, dan sistem autentikasi aman untuk mengelola data institusional skala besar.',
    problem:
      'Selama masa magang di Politeknik Negeri Bandung (POLBAN), saya mengidentifikasi bahwa sistem pelacakan alumni yang lama menghadapi tantangan dalam stabilitas dan keamanan data. Melalui audit sistem, saya menemukan bahwa proses pengumpulan data manual tidak efisien dan tidak memiliki metode autentikasi yang aman.',
    solution:
      'Saya memimpin tim pengembangan untuk membangun ulang keseluruhan sistem menggunakan CodeIgniter 4. Untuk memastikan integritas data, saya mengimplementasikan Activity Log untuk audit sistem dan fitur Secure Reset Password yang terintegrasi dengan Email SMTP untuk verifikasi real-time. Selanjutnya, saya merekayasa ulang modul kuesioner dinamis agar lebih fleksibel.',
    impact:
      'Penugasan kerja ini menghasilkan platform yang lebih stabil dan aman, serta mampu menangani data institusional skala besar. Di luar coding, saya mengambil inisiatif untuk mempelajari dan mengeksekusi secara langsung proses deployment aplikasi ke server Linux. Proyek ini sangat mengasah kepemimpinan teknis saya.',
    link: 'https://github.com/Gwrzlh/TRACER-STUDY.git',
  },
  {
    id: 3,
    title: 'SmartinApp (Sistem Manajemen Kursus)',
    client: 'SMKN 1 SUBANG',
    type: 'Proyek Individu',
    role: 'System Architect & Fullstack Developer',
    year: '2026',
    image: smartinImg,
    tags: ['Laravel', 'System Architecture', 'ERD', 'UI/UX Design', 'Fullstack'],
    shortDescription:
      'Platform khusus yang dirancang untuk mendigitalisasi seluruh ekosistem administrasi dan keuangan kursus offline.',
    problem:
      'Melalui riset terhadap pusat pembelajaran offline, saya mengidentifikasi inefisiensi signifikan yang disebabkan oleh proses administrasi siswa secara manual dan pencatatan transaksi berbasis kertas. Sistem manual ini sering menyebabkan redundansi data, ketidakakuratan finansial, dan alur kerja operasional yang lambat.',
    solution:
      'Saya mengembangkan SmartinApp, membangun proyek ini dari awal, dimulai dengan perencanaan sistem yang komprehensif termasuk Flowchart, Entity-Relationship Diagram (ERD), dan desain UI/UX. Aplikasi ini mengotomatisasi pendaftaran siswa, pembayaran biaya, dan pengarsipan data, memberikan dasbor manajemen yang terpusat.',
    impact:
      'Dikembangkan sebagai Proyek Uji Kompetensi (Ujikom) kejuruan saya, SmartinApp membuktikan kemampuan saya untuk mengelola siklus hidup pengembangan perangkat lunak secara mandiri. Proyek ini memperdalam pemahaman saya tentang arsitektur sistem dan normalisasi data.',
    link: 'https://github.com/Gwrzlh/SmartinApp',
  },
]

const activeProject = ref<ProjectItem | null>(null)

const openModal = (project: ProjectItem) => {
  activeProject.value = project
}

const closeModal = () => {
  activeProject.value = null
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && activeProject.value) {
    closeModal()
  }
}

watch(activeProject, (val) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = val ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <section id="projects" class="py-20 sm:py-28 scroll-mt-32 md:scroll-mt-24">
    <div class="container">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div class="max-w-2xl">
          <span class="ios-badge mb-4">Karya Terpilih</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold mb-3">Proyek Unggulan</h2>
          <p class="text-base sm:text-lg text-theme-muted leading-relaxed">
            Studi kasus nyata dari proyek instansi, magang industri, hingga arsitektur sistem mandiri dengan fokus pada keandalan dan dampak pengguna.
          </p>
        </div>
        <p class="text-xs font-medium text-theme-muted ios-glass-subtle px-4 py-2 rounded-full self-start md:self-auto">
          Klik kartu untuk membaca studi kasus lengkap
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="project in projects"
          :key="project.id"
          class="group ios-glass rounded-[32px] p-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glass-lg flex flex-col overflow-visible"
        >
          <!-- Image Wrapper (keeps rounded clipping only on media) -->
          <div class="relative overflow-hidden rounded-[24px] aspect-[4/3] bg-white/60">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />

            <!-- Top Floating Year & Type Pills -->
            <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <span class="rounded-full bg-black/55 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-semibold text-white">
                {{ project.year }}
              </span>
              <span class="rounded-full bg-white/80 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-theme-main">
                {{ project.type }}
              </span>
            </div>

            <!-- Client Caption -->
            <div class="absolute bottom-3 left-3 right-3">
              <p class="text-[11px] font-medium text-white/85 truncate">{{ project.client }}</p>
            </div>
          </div>

          <!-- Content -->
          <div class="p-3.5 pt-4 flex flex-col gap-3.5 flex-grow overflow-visible">
            <div>
              <h3 class="text-lg font-bold text-theme-main leading-snug mb-1.5">
                {{ project.title }}
              </h3>
              <p class="text-xs font-medium text-theme-accent mb-2">{{ project.role }}</p>
              <p class="text-sm text-theme-muted leading-relaxed line-clamp-3">
                {{ project.shortDescription }}
              </p>
            </div>

            <!-- Interactive Tech Tags with Proximity Popup -->
            <div class="pt-1 overflow-visible">
              <TechStackGroup :items="project.tags" compact gap-class="gap-1.5" />
            </div>

            <button
              type="button"
              @click="openModal(project)"
              class="btn btn-glass mt-auto w-full !py-2.5 !text-sm group-hover:bg-white"
            >
              <span>Lihat Studi Kasus</span>
              <svg viewBox="0 0 24 24" class="w-4 h-4 fill-none stroke-current" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
              </svg>
            </button>
          </div>
        </article>
      </div>
    </div>

    <!-- iOS Frosted Glass Case Study Sheet / Modal -->
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="activeProject"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/35 backdrop-blur-md"
        @click.self="closeModal"
      >
        <section
          role="dialog"
          aria-modal="true"
          class="relative z-10 w-full max-w-3xl rounded-[34px] ios-glass-strong shadow-glass-lg flex flex-col max-h-[88dvh] overflow-hidden"
        >
          <!-- Modal Header -->
          <div class="flex items-start justify-between gap-4 p-6 sm:p-7 border-b border-black/[0.06] shrink-0">
            <div>
              <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-theme-accent mb-2">
                <span class="rounded-full bg-theme-accent-light px-2.5 py-0.5">{{ activeProject.year }}</span>
                <span class="text-theme-muted">•</span>
                <span class="text-theme-muted uppercase tracking-wider">{{ activeProject.type }}</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-theme-main">
                {{ activeProject.title }}
              </h3>
              <p class="text-theme-muted mt-1.5 text-sm">
                {{ activeProject.client }} • <span class="font-medium text-theme-main">{{ activeProject.role }}</span>
              </p>
            </div>
            <button
              type="button"
              @click="closeModal"
              class="h-9 w-9 shrink-0 rounded-full ios-glass-subtle flex items-center justify-center text-theme-muted hover:text-theme-main transition-colors"
              aria-label="Tutup detail proyek"
            >
              <svg viewBox="0 0 24 24" class="w-4 h-4 stroke-current" fill="none" stroke-width="2.2">
                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <!-- Modal Body -->
          <div class="p-6 sm:p-7 space-y-4 overflow-y-auto">
            <div class="rounded-2xl bg-white/55 border border-white/80 p-4 sm:p-5">
              <h4 class="text-sm font-bold uppercase tracking-wider text-theme-accent mb-1.5">
                Pemahaman Masalah & Riset
              </h4>
              <p class="text-theme-muted leading-relaxed text-sm sm:text-base">{{ activeProject.problem }}</p>
            </div>

            <div class="rounded-2xl bg-white/55 border border-white/80 p-4 sm:p-5">
              <h4 class="text-sm font-bold uppercase tracking-wider text-theme-main mb-1.5">
                Pemecahan Masalah Efektif
              </h4>
              <p class="text-theme-muted leading-relaxed text-sm sm:text-base">{{ activeProject.solution }}</p>
            </div>

            <div class="rounded-2xl bg-white/55 border border-white/80 p-4 sm:p-5">
              <h4 class="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-1.5">
                Dampak & Pembelajaran
              </h4>
              <p class="text-theme-muted leading-relaxed text-sm sm:text-base">{{ activeProject.impact }}</p>
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="p-5 sm:p-6 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 bg-white/45 overflow-visible">
            <TechStackGroup :items="activeProject.tags" compact gap-class="gap-1.5" />
            <a
              v-if="activeProject.link"
              :href="activeProject.link"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary !py-2.5 !px-5 !text-sm shrink-0"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <span>Lihat di GitHub</span>
            </a>
          </div>
        </section>
      </div>
    </Transition>
  </section>
</template>
