<template>
  <section class="max-w-3xl mx-auto py-4">
    <div class="mb-12">
      <p class="text-xs uppercase tracking-widest text-teal-700 font-semibold mb-3">
        Notre Maison
      </p>
      <h1 class="font-serif text-4xl sm:text-5xl text-stone-900 mb-4 leading-tight">
        Une boutique à taille humaine, guidée par la justesse.
      </h1>
      <p class="text-stone-600 text-lg leading-relaxed">
        Chez L'Échoppe, nous croyons qu'un bel objet du quotidien n'a pas besoin d'en faire trop.
        Chaque référence de notre collection est retenue pour son utilité, son confort et sa tenue dans le temps.
      </p>
    </div>

    <div class="divide-y divide-stone-200 border-y border-stone-200">
      <div
        v-for="item in commitments"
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
        Envie de découvrir nos pièces disponibles dès maintenant ?
      </p>
      <NuxtLink to="/products" class="btn">
        Explorer la collection →
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
const commitments = [
  {
    step: '01',
    title: 'Sélection exigeante',
    description:
      'Des pièces polyvalentes — du manteau de mi-saison aux bijoux du quotidien — retenues pour leur coupe et leur durabilité.'
  },
  {
    step: '02',
    title: 'Prix justes & clairs',
    description:
      'Pas de fausses promotions ni de frais cachés : nos tarifs reflètent la qualité réelle de chaque article tout au long de l’année.'
  },
  {
    step: '03',
    title: 'Préparation attentive',
    description:
      'Chaque commande est contrôlée puis emballée avec soin afin de vous parvenir en parfait état sous 48 heures ouvrées.'
  },
  {
    step: '04',
    title: 'Accompagnement simple',
    description:
      'Un doute sur une taille, une matière ou un retour ? Nous privilégions des échanges directs, rapides et sans complication.'
  }
]
</script>
