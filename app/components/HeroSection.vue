<template>
  <section id="home" class="min-h-screen flex items-center pt-[100px] bg-[radial-gradient(circle_at_top_right,_rgba(255,123,0,0.05),_transparent_40%),_radial-gradient(circle_at_bottom_left,_rgba(255,123,0,0.03),_transparent_40%)]">
    <div class="container flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div class="animate-fade-up text-center lg:text-left">
        <span class="badge mx-auto lg:mx-0">Halo, perkenalkan!</span>
        <h1 class="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold tracking-tight mb-6 leading-[1.1]">
          Saya Daffa Rizquloh.<br />
          <span class="text-theme-accent">Web Developer.</span>
        </h1>
        <p class="text-lg text-theme-muted max-w-[500px] mx-auto lg:mx-0 mb-10 leading-relaxed [animation-delay:100ms]">
       Saya adalah seorang Software Engineer dan inovator yang berdedikasi membangun aplikasi berskala industri. Dengan fondasi kuat pada ekosistem Laravel dan arsitektur REST API, serta eksplorasi aktif pada Go, saya mengubah tantangan kompleks menjadi sistem digital yang aman, efisien, dan berdampak nyata.
        </p>
        <div class="flex flex-wrap justify-center lg:justify-start gap-4 [animation-delay:200ms]">
          <a href="#projects" class="btn btn-primary">Lihat Proyek</a>
          <a href="#about" class="btn btn-outline">Lebih Lanjut</a>
        </div>
      </div>
      
      <div class="flex justify-center items-center relative animate-fade-up [animation-delay:300ms] mb-8 lg:mb-0">
        <div class="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[400px] lg:h-[400px] flex justify-center items-center">
          <div class="absolute inset-0 rounded-full bg-gradient-to-br from-theme-accent to-[#FFB677] opacity-20 blur-2xl"></div>
          <div class="relative z-10 w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[320px] lg:h-[320px] rounded-[32px] overflow-hidden border border-white/30 shadow-2xl bg-white/80">
            <img src="../assets/foto/fotoprofile.jpeg" alt="Foto Profil Daffa Rizquloh" class="w-full h-full object-cover" />
          </div>
          <div class="absolute -bottom-4 lg:-bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-theme-bg/90 border border-theme-border px-4 py-2 lg:px-5 lg:py-3 shadow-lg whitespace-nowrap">
            <p class="text-xs sm:text-sm font-semibold text-theme-main">Daffa Rizquloh</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
