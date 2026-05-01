<template>
  <footer id="contact" class="bg-theme-main text-white/80 pt-20">
    <div class="container grid grid-cols-1 md:grid-cols-[2fr_1fr_2fr] gap-10 mb-16">
      <div>
        <h2 class="font-heading text-3xl font-extrabold text-white mb-4">Daffa<span class="text-theme-accent">.</span></h2>
        <p>Membangun solusi digital.</p>
      </div>
      
      <div class="flex flex-col gap-3">
        <h3 class="text-white text-xl mb-3">Menu</h3>
        <a href="#home" class="text-white/60 hover:text-theme-accent transition-colors">Beranda</a>
        <a href="#about" class="text-white/60 hover:text-theme-accent transition-colors">Tentang</a>
        <a href="#projects" class="text-white/60 hover:text-theme-accent transition-colors">Proyek</a>
        <a href="#contact" class="text-white/60 hover:text-theme-accent transition-colors">Kontak</a>
      </div>
      
      <div>
        <h3 class="text-white text-xl mb-3">Mari Berkolaborasi</h3>
        <p class="mb-5 text-[0.95rem] leading-relaxed">Tertarik untuk berkolaborasi? Mari kita ciptakan karya yang berdampak. Hubungi saya melalui platform di bawah ini untuk mendiskusikan proyek Anda lebih lanjut.</p>
        <div class="flex flex-col gap-3">
          <button @click="openEmail" class="inline-flex items-center gap-3 rounded-[18px] bg-white/10 px-4 py-3 text-white transition hover:bg-white/15 w-full text-left cursor-pointer">
            <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7.5L18 7H6l6 4.5ZM6 9.76V18h12V9.76l-6 4.5-6-4.5Z"/></svg>
            Email
          </button>
          <a href="https://wa.me/6283133595018" target="_blank" rel="noreferrer" class="inline-flex items-center gap-3 rounded-[18px] bg-white/10 px-4 py-3 text-white transition hover:bg-white/15">
            <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.671.149-.198.297-.767.966-.94 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.198-.298.298-.497.099-.198.05-.372-.025-.521-.074-.148-.671-1.611-.92-2.206-.242-.579-.487-.5-.671-.51l-.573-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.273-.198-.57-.347Z"/></svg>
            WhatsApp
          </a>
          <a href="https://instagram.com/rightqloh" target="_blank" rel="noreferrer" class="inline-flex items-center gap-3 rounded-[18px] bg-white/10 px-4 py-3 text-white transition hover:bg-white/15">
            <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10Zm-5 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm4.75-.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"/></svg>
            Instagram
          </a>
           <a href="https://www.linkedin.com/in/daffa-rizquloh/" target="_blank" rel="noreferrer" class="inline-flex items-center gap-3 rounded-[18px] bg-white/10 px-4 py-3 text-white transition hover:bg-white/15">
            <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            Linkedin
          </a>
        </div>
      </div>
    </div>
    
    <div class="border-t border-white/10 py-6 text-center text-sm text-white/50">
      <div class="container">
        <p>&copy; {{ new Date().getFullYear() }} Daffa Rizquloh. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const openEmail = () => {
  window.location.href = 'mailto:dafarizqulloh138@gmail.com'
}
</script>
