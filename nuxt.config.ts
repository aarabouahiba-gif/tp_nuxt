// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  devServer: {
    host: '127.0.0.1'
  },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: "L'Échoppe — Boutique Nuxt 3",
      meta: [
        { name: 'description', content: 'TP 1 Nuxt 3 — Boutique simple et créative avec Tailwind CSS et FakeStoreAPI.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
        }
      ]
    }
  }
})
