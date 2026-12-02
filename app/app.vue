<script setup lang="ts">
const siteUrl = 'https://daffarizquloh-portofolio.vercel.app'
const siteTitle = 'Daffa Rizquloh — Software Engineer & Fullstack Web Developer'
const siteDescription =
  'Portofolio Daffa Rizquloh, Software Engineer & Fullstack Web Developer dengan keahlian Laravel, Go, REST API, Vue/Nuxt.js, dan arsitektur sistem.'
const ogImageUrl = `${siteUrl}/portoBenner.png`
const ogImageAlt = 'Preview Portofolio Daffa Rizquloh — Software Engineer & Fullstack Web Developer'

useHead({
  link: [
    { rel: 'canonical', href: siteUrl }
  ]
})

useSeoMeta({
  title: siteTitle,
  description: siteDescription,
  ogSiteName: 'Daffa Rizquloh Portfolio',
  ogLocale: 'id_ID',
  ogType: 'website',
  ogUrl: siteUrl,
  ogTitle: siteTitle,
  ogDescription: siteDescription,
  ogImage: ogImageUrl,
  ogImageSecureUrl: ogImageUrl,
  ogImageType: 'image/png',
  ogImageWidth: 1918,
  ogImageHeight: 879,
  ogImageAlt,
  twitterCard: 'summary_large_image',
  twitterTitle: siteTitle,
  twitterDescription: siteDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: ogImageAlt,
})
</script>

<template>
  <div class="relative flex flex-col min-h-[100svh] overflow-x-clip">
    <!-- Ambient iOS Liquid Glass Backdrop Orbs (GPU-friendly blur scaling for Android) -->
    <div aria-hidden="true" class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div class="transform-gpu absolute -top-28 -left-24 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full bg-sky-200/50 blur-[70px] sm:blur-[110px]" />
      <div class="transform-gpu absolute top-16 right-[-8%] h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full bg-orange-200/50 blur-[75px] sm:blur-[120px]" />
      <div class="transform-gpu absolute top-[48%] left-[10%] h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] rounded-full bg-indigo-200/40 blur-[75px] sm:blur-[120px]" />
      <div class="transform-gpu absolute bottom-[-8%] right-[12%] h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full bg-amber-100/60 blur-[75px] sm:blur-[120px]" />
    </div>

    <AppHeader />
    <main class="flex-grow">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
    </main>
    <AppFooter />
  </div>
</template>
