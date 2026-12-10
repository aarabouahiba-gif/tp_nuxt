<template>
  <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-6 lg:py-12">
    <div class="lg:col-span-6 space-y-6">
      <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-200/70 text-stone-700 text-xs font-medium tracking-wide">
        <span class="w-1.5 h-1.5 rounded-full bg-teal-600"></span>
        TP 1 • Nuxt 3 &amp; Tailwind CSS
      </span>

      <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-stone-900">
        Une boutique simple, claire et bien structurée.
      </h1>

      <p class="text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl">
        Bienvenue sur <strong class="font-medium text-stone-900">L'Échoppe</strong>.
        Ce mini-projet met en pratique l'essentiel de Nuxt 3 : routage automatique,
        mises en page dédiées, composants réutilisables et chargement de vrais produits
        depuis FakeStoreAPI.
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-2">
        <NuxtLink to="/products" class="btn !px-6 !py-3">
          <span>Explorer le catalogue</span>
          <span>→</span>
        </NuxtLink>
        <NuxtLink to="/about" class="btn-ghost !px-6 !py-3">
          Comprendre l'architecture
        </NuxtLink>
      </div>
    </div>

    <div class="lg:col-span-6 grid grid-cols-2 gap-4">
      <div class="col-span-2 sm:col-span-1 rounded-3xl bg-teal-800 text-white p-7 flex flex-col justify-between min-h-[220px]">
        <span class="text-xs uppercase tracking-widest text-teal-200/90 font-medium">
          Données en direct
        </span>
        <div>
          <p class="font-serif text-3xl leading-tight mb-2">FakeStore API</p>
          <p class="text-sm text-teal-100/85 leading-relaxed">
            Des articles récupérés côté serveur avec <code class="text-white font-mono text-xs">useFetch</code>.
          </p>
        </div>
      </div>

      <div class="col-span-2 sm:col-span-1 rounded-3xl bg-[#EAE5DA] text-stone-900 p-7 flex flex-col justify-between min-h-[220px]">
        <div class="w-10 h-10 rounded-full border border-stone-900/20 flex items-center justify-center">
          <svg class="w-5 h-5 text-stone-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h10M4 18h16" />
          </svg>
        </div>
        <div>
          <p class="font-serif text-2xl mb-1.5">Zéro répétition</p>
          <p class="text-sm text-stone-600 leading-relaxed">
            Deux layouts distincts et des composants autonomes pour chaque vue.
          </p>
        </div>
      </div>

      <NuxtLink
        to="/products"
        class="col-span-2 group rounded-3xl bg-white border border-stone-200/80 p-6 flex items-center justify-between hover:border-teal-700/50 hover:shadow-md transition-all"
      >
        <div>
          <p class="text-xs uppercase tracking-widest text-stone-400 mb-1">Accès rapide</p>
          <p class="font-serif text-xl text-stone-900">Parcourir les vêtements, bijoux &amp; high-tech</p>
        </div>
        <span class="w-11 h-11 rounded-full bg-stone-100 group-hover:bg-teal-700 group-hover:text-white flex items-center justify-center transition-colors">
          →
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
