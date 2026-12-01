<script setup lang="ts">
import { ref } from 'vue'

const emailAddress = 'dafarizqulloh138@gmail.com'
const copied = ref(false)

const openEmail = () => {
  window.location.href = `mailto:${emailAddress}`
}

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(emailAddress)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    openEmail()
  }
}
</script>

<template>
  <footer id="contact" class="pt-10 pb-[calc(3.5rem+env(safe-area-inset-bottom))] scroll-mt-32 md:scroll-mt-24">
    <div class="container">
      <div class="ios-glass-dark rounded-[38px] p-8 sm:p-12 text-white relative overflow-hidden">
        <!-- Subtle top highlight glow -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-24 right-10 h-60 w-60 rounded-full bg-theme-accent/20 blur-[90px]"
        />

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-12 items-start">
          <!-- Left Pitch -->
          <div>
            <span class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold text-white/90 mb-5">
              <span class="h-2 w-2 rounded-full bg-emerald-400" />
              Terbuka untuk Diskusi & Kolaborasi
            </span>

            <h2 class="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
              Mari Ciptakan Karya Digital yang Berdampak<span class="text-theme-accent">.</span>
            </h2>
            <p class="text-white/70 text-sm sm:text-base leading-relaxed max-w-lg mb-7">
              Tertarik berkolaborasi membangun aplikasi web, sistem informasi, atau API yang andal? Hubungi saya langsung melalui platform di samping atau salin alamat email di bawah ini.
            </p>

            <!-- Email Pill with Copy Action -->
            <div class="inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white/[0.08] border border-white/15 p-2">
              <button
                type="button"
                @click="openEmail"
                class="px-3 py-1.5 text-xs sm:text-sm font-medium text-white hover:text-theme-accent transition-colors"
              >
                {{ emailAddress }}
              </button>
              <button
                type="button"
                @click="copyEmail"
                class="rounded-xl bg-white text-theme-main px-3.5 py-1.5 text-xs font-semibold hover:bg-white/90 transition active:scale-95"
              >
                {{ copied ? 'Tersalin!' : 'Salin Email' }}
              </button>
            </div>
          </div>

          <!-- Right: iOS Control Center Social Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              @click="openEmail"
              class="flex items-center gap-3.5 rounded-[22px] bg-white/[0.08] border border-white/15 p-4 text-left transition-all duration-200 hover:bg-white/[0.14] hover:-translate-y-0.5 cursor-pointer"
            >
              <div class="h-10 w-10 rounded-xl bg-theme-accent/20 text-theme-accent flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current">
                  <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7.5L18 7H6l6 4.5ZM6 9.76V18h12V9.76l-6 4.5-6-4.5Z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-white">Email</p>
                <p class="text-xs text-white/60">Kirim pesan langsung</p>
              </div>
            </button>

            <a
              href="https://wa.me/6283133595018"
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-3.5 rounded-[22px] bg-white/[0.08] border border-white/15 p-4 transition-all duration-200 hover:bg-white/[0.14] hover:-translate-y-0.5"
            >
              <div class="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.671.149-.198.297-.767.966-.94 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.198-.298.298-.497.099-.198.05-.372-.025-.521-.074-.148-.671-1.611-.92-2.206-.242-.579-.487-.5-.671-.51l-.573-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.273-.198-.57-.347Z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-white">WhatsApp</p>
                <p class="text-xs text-white/60">Respon cepat via chat</p>
              </div>
            </a>

            <a
              href="https://instagram.com/rightqloh"
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-3.5 rounded-[22px] bg-white/[0.08] border border-white/15 p-4 transition-all duration-200 hover:bg-white/[0.14] hover:-translate-y-0.5"
            >
              <div class="h-10 w-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current">
                  <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10Zm-5 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm4.75-.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-white">Instagram</p>
                <p class="text-xs text-white/60">@rightqloh</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/daffa-rizquloh/"
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-3.5 rounded-[22px] bg-white/[0.08] border border-white/15 p-4 transition-all duration-200 hover:bg-white/[0.14] hover:-translate-y-0.5"
            >
              <div class="h-10 w-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-white">LinkedIn</p>
                <p class="text-xs text-white/60">Daffa Rizquloh</p>
              </div>
            </a>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="relative z-10 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>&copy; {{ new Date().getFullYear() }} Daffa Rizquloh. All rights reserved.</p>
          <div class="flex items-center gap-5">
            <a href="#home" class="hover:text-white transition-colors">Beranda</a>
            <a href="#about" class="hover:text-white transition-colors">Keahlian</a>
            <a href="#tech-stack" class="hover:text-white transition-colors">Tech Stack</a>
            <a href="#projects" class="hover:text-white transition-colors">Proyek</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
