<script setup>
import { ref } from 'vue'
import butagiImg from '~/assets/foto/butagi.jpeg'
import polbanImg from '~/assets/foto/projectpolban.png'
import smartinImg from '~/assets/foto/smartin.png'

const projects = [
  {
    id: 1,
    title: 'BUTAGI (Sistem Informasi Buku Tamu Digital)',
    client: 'BP4D Kab. Subang',
    type: 'Proyek Tim',
    role: 'Team Leader & Fullstack Developer',
    year: '2025',
    image: butagiImg,
    tags: ['Laravel', 'QR-Code', 'Chatbot', 'Real-time', 'Fullstack'],
    shortDescription: 'Sistem registrasi tamu digital berbasis QR-Code dengan validasi keamanan real-time dan integrasi chatbot untuk instansi pemerintah.',
    problem: 'Sistem registrasi tamu tradisional di instansi pemerintah lambat, rentan terhadap kehilangan data fisik, dan kurang interaktif bagi pengunjung. Melalui observasi, tim saya mengidentifikasi kebutuhan kritis akan solusi pengarsipan digital yang aman, cepat, dan terpusat.',
    solution: 'Untuk mengatasi hal ini, saya merancang BUTAGI. Saya mengintegrasikan fitur "Registrasi Cepat" berbasis QR-Code untuk memangkas waktu antrean secara signifikan. Untuk memastikan keamanan tingkat tinggi bagi tamu VIP/formal, saya mengimplementasikan sistem validasi berlapis menggunakan tangkapan foto real-time dan tanda tangan digital. Selain itu, saya mengembangkan chatbot interaktif untuk mengotomatisasi pertanyaan umum (FAQ) instansi.',
    impact: 'Proyek inisiatif kelompok ini memenangkan Juara 1 Inovasi Digital di Subang Innovation Festival. Proyek ini secara drastis meningkatkan keterampilan rekayasa backend saya (Laravel) dan mengajarkan saya cara memimpin tim sekaligus merancang antarmuka yang ramah pengguna, yang dapat diakses oleh pengunjung dari segala usia.',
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
    shortDescription: 'Platform pelacakan alumni dengan kuesioner dinamis, activity log, dan sistem autentikasi aman untuk mengelola data institusional skala besar.',
    problem: 'Selama masa magang di Politeknik Negeri Bandung (POLBAN), saya mengidentifikasi bahwa sistem pelacakan alumni yang lama menghadapi tantangan dalam stabilitas dan keamanan data. Melalui audit sistem, saya menemukan bahwa proses pengumpulan data manual tidak efisien dan tidak memiliki metode autentikasi yang aman.',
    solution: 'Saya memimpin tim pengembangan untuk membangun ulang keseluruhan sistem menggunakan CodeIgniter 4. Untuk memastikan integritas data, saya mengimplementasikan Activity Log untuk audit sistem dan fitur Secure Reset Password yang terintegrasi dengan Email SMTP untuk verifikasi real-time. Selanjutnya, saya merekayasa ulang modul kuesioner dinamis agar lebih fleksibel.',
    impact: 'Penugasan kerja ini menghasilkan platform yang lebih stabil dan aman, serta mampu menangani data institusional skala besar. Di luar coding, saya mengambil inisiatif untuk mempelajari dan mengeksekusi secara langsung proses deployment aplikasi ke server Linux. Proyek ini sangat mengasah kepemimpinan teknis saya.',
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
    tags: ['laravel','System Architecture', 'ERD', 'UI/UX Design', 'Fullstack'],
    shortDescription: 'Platform khusus yang dirancang untuk mendigitalisasi seluruh ekosistem administrasi dan keuangan kursus offline.',
    problem: 'Melalui riset terhadap pusat pembelajaran offline, saya mengidentifikasi inefisiensi signifikan yang disebabkan oleh proses administrasi siswa secara manual dan pencatatan transaksi berbasis kertas. Sistem manual ini sering menyebabkan redundansi data, ketidakakuratan finansial, dan alur kerja operasional yang lambat.',
    solution: 'Saya mengembangkan SmartinApp, membangun proyek ini dari awal, dimulai dengan perencanaan sistem yang komprehensif termasuk Flowchart, Entity-Relationship Diagram (ERD), dan desain UI/UX. Aplikasi ini mengotomatisasi pendaftaran siswa, pembayaran biaya, dan pengarsipan data, memberikan dasbor manajemen yang terpusat.',
    impact: 'Dikembangkan sebagai Proyek Uji Kompetensi (Ujikom) kejuruan saya, SmartinApp membuktikan kemampuan saya untuk mengelola siklus hidup pengembangan perangkat lunak secara mandiri. Proyek ini memperdalam pemahaman saya tentang arsitektur sistem dan normalisasi data.',
    link: 'https://github.com/Gwrzlh/SmartinApp',
  }
]

const activeProject = ref(null)

const openModal = (project) => {
  activeProject.value = project
}

const closeModal = () => {
  activeProject.value = null
}
</script>

<template>
  <section id="projects" class="py-[100px] bg-theme-bg">
    <div class="container">
      <div class="text-center mb-16 animate-fade-up">
        <h2 class="text-4xl mb-4">Proyek Unggulan</h2>
        <p class="text-lg text-theme-muted max-w-2xl mx-auto">Beberapa karya terbaik yang pernah saya bangun, dengan fokus pada solusi sistem yang rapi, fungsional, dan memberikan dampak nyata.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article
          v-for="project in projects"
          :key="project.id"
          class="bg-theme-surface rounded-[24px] overflow-hidden border border-theme-border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-transparent flex flex-col"
        >
          <div class="relative overflow-hidden aspect-[4/3]">
            <img :src="project.image" :alt="project.title" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"></div>
          </div>
          <div class="p-6 flex flex-col gap-4 flex-grow">
            <div class="flex flex-wrap gap-2 mb-2">
              <span v-for="tag in project.tags" :key="tag" class="text-xs font-semibold px-2.5 py-1 bg-theme-bg text-theme-main rounded">{{ tag }}</span>
            </div>
            <div>
              <h3 class="text-xl font-semibold mb-2">{{ project.title }}</h3>
              <p class="text-sm text-theme-muted min-h-[5rem]">{{ project.shortDescription }}</p>
            </div>
            <button @click="openModal(project)" class="btn btn-outline mt-auto w-full">Lihat Detail</button>
          </div>
        </article>
      </div>
    </div>

    <div v-if="activeProject" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" @click.self="closeModal">
      <section class="relative z-10 w-full max-w-3xl rounded-[32px] bg-theme-bg border border-theme-border shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div class="flex items-start justify-between gap-4 p-6 border-b border-theme-border shrink-0">
          <div>
            <div class="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-theme-accent mb-2">
              <span class="font-bold">{{ activeProject.year }}</span>
              <span class="w-1 h-1 rounded-full bg-theme-border"></span>
              <span>{{ activeProject.type }}</span>
            </div>
            <h3 class="mt-1 text-2xl md:text-3xl font-semibold">{{ activeProject.title }}</h3>
            <p class="text-theme-muted mt-2 text-sm md:text-base">{{ activeProject.client }} • <span class="text-theme-main">{{ activeProject.role }}</span></p>
          </div>
          <button @click="closeModal" class="text-theme-muted hover:text-theme-main text-2xl leading-none" aria-label="Tutup detail proyek">×</button>
        </div>
        
        <div class="p-6 space-y-6 overflow-y-auto">
          <div>
            <h4 class="text-lg font-semibold mb-2 text-theme-main">Pemahaman Masalah & Riset</h4>
            <p class="text-theme-muted leading-relaxed text-sm md:text-base">{{ activeProject.problem }}</p>
          </div>
          <div>
            <h4 class="text-lg font-semibold mb-2 text-theme-main">Pemecahan Masalah Efektif</h4>
            <p class="text-theme-muted leading-relaxed text-sm md:text-base">{{ activeProject.solution }}</p>
          </div>
          <div>
            <h4 class="text-lg font-semibold mb-2 text-theme-main">Dampak & Pelajaran</h4>
            <p class="text-theme-muted leading-relaxed text-sm md:text-base">{{ activeProject.impact }}</p>
          </div>
        </div>

        <div class="p-6 pt-4 border-t border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 bg-theme-surface">
          <div class="flex flex-wrap gap-2">
            <span v-for="tag in activeProject.tags" :key="tag" class="text-xs font-semibold px-3 py-1.5 bg-theme-bg border border-theme-border text-theme-main rounded-md">{{ tag }}</span>
          </div>
          <a v-if="activeProject.link" :href="activeProject.link" target="_blank" rel="noopener noreferrer" class="btn btn-outline text-sm py-2 shrink-0 flex items-center gap-2">
            <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"></path></svg>
            Lihat di GitHub
          </a>
        </div>
      </section>
    </div>
  </section>
</template>
