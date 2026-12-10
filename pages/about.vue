<template>
  <section class="max-w-3xl mx-auto py-4">
    <div class="mb-12">
      <p class="text-xs uppercase tracking-widest text-teal-700 font-semibold mb-3">
        À propos du TP
      </p>
      <h1 class="font-serif text-4xl sm:text-5xl text-stone-900 mb-4">
        Comment cette application fonctionne ?
      </h1>
      <p class="text-stone-600 text-lg leading-relaxed">
        Plutôt que d'empiler du code inutile, chaque dossier de Nuxt 3 joue un rôle précis pour garder le projet lisible et facile à maintenir.
      </p>
    </div>

    <div class="divide-y divide-stone-200 border-y border-stone-200">
      <div
        v-for="item in pillars"
        :key="item.step"
        class="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
      >
        <div class="sm:col-span-5 flex items-baseline gap-3">
          <span class="font-mono text-xs text-teal-700 font-semibold">{{ item.step }}</span>
          <h2 class="font-serif text-xl text-stone-900">{{ item.title }}</h2>
        </div>
        <p class="sm:col-span-7 text-sm sm:text-base text-stone-600 leading-relaxed">
          {{ item.description }}
        </p>
      </div>
    </div>

    <div class="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#EAE5DA]/70 px-6 py-5">
      <p class="text-sm text-stone-700">
        Prêt à voir le résultat concret avec les données de l'API ?
      </p>
      <NuxtLink to="/products" class="btn">
        Voir les produits →
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
const pillars = [
  {
    step: '01',
    title: 'Routage par fichiers',
    description:
      'Chaque fichier dans pages/ crée automatiquement sa route (/ , /about, /products et la route dynamique /products/:id) sans routeur manuel.'
  },
  {
    step: '02',
    title: 'Layouts réutilisables',
    description:
      'default.vue encadre les pages éditoriales, tandis que Product.vue offre un en-tête épuré dédié à la navigation dans le catalogue.'
  },
  {
    step: '03',
    title: 'Composants ciblés',
    description:
      'ProductCard affiche chaque vignette de la grille et ProductDetails met en scène la fiche complète d’un article.'
  },
  {
    step: '04',
    title: 'Appels API propres',
    description:
      'useFetch récupère la liste des produits et chaque fiche individuelle avec une clé unique par identifiant pour éviter le cache croisé.'
  }
]
</script>
