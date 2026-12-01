// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Daffa Rizquloh — Software Engineer & Fullstack Web Developer',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover'
        },
        {
          name: 'theme-color',
          content: '#F4F6FA'
        },
        {
          name: 'description',
          content: 'Portofolio Daffa Rizquloh, Software Engineer & Fullstack Developer dengan keahlian Laravel, Go, REST API, Vue/Nuxt.js, dan arsitektur sistem.'
        }
      ]
    }
  }
})
