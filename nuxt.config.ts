// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  devServer: {
    host: '127.0.0.1'
  },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: "L'Échoppe — Sélection d'essentiels",
      meta: [
        { name: 'description', content: "L'Échoppe — Boutique en ligne de vêtements, bijoux et essentiels du quotidien." }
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
