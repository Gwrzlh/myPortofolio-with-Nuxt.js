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
