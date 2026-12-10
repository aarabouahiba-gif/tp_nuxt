<template>
  <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-6 lg:py-12">
    <div class="lg:col-span-6 space-y-6">
      <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-200/70 text-stone-700 text-xs font-medium tracking-wide">
        <span class="w-1.5 h-1.5 rounded-full bg-teal-600"></span>
        Sélection permanente • Nouvelle saison
      </span>

      <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-stone-900">
        L'essentiel, pensé pour durer.
      </h1>

      <p class="text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl">
        Bienvenue chez <strong class="font-medium text-stone-900">L'Échoppe</strong>.
        Une maison indépendante dédiée aux pièces justes du quotidien : prêt-à-porter intemporel,
        bijoux discrets et accessoires choisis pour vous accompagner longtemps.
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-2">
        <NuxtLink to="/products" class="btn !px-6 !py-3">
          <span>Découvrir la collection</span>
          <span>→</span>
        </NuxtLink>
        <NuxtLink to="/about" class="btn-ghost !px-6 !py-3">
          Notre histoire
        </NuxtLink>
      </div>
    </div>

    <div class="lg:col-span-6 grid grid-cols-2 gap-4">
      <div class="col-span-2 sm:col-span-1 rounded-3xl bg-teal-800 text-white p-7 flex flex-col justify-between min-h-[220px]">
        <span class="text-xs uppercase tracking-widest text-teal-200/90 font-medium">
          Curation
        </span>
        <div>
          <p class="font-serif text-3xl leading-tight mb-2">Pièces choisies</p>
          <p class="text-sm text-teal-100/85 leading-relaxed">
            Des matières fiables et des coupes nettes, sans superflu.
          </p>
        </div>
      </div>

      <div class="col-span-2 sm:col-span-1 rounded-3xl bg-[#EAE5DA] text-stone-900 p-7 flex flex-col justify-between min-h-[220px]">
        <div class="w-10 h-10 rounded-full border border-stone-900/20 flex items-center justify-center">
          <svg class="w-5 h-5 text-stone-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
          </svg>
        </div>
        <div>
          <p class="font-serif text-2xl mb-1.5">Expédition 48h</p>
          <p class="text-sm text-stone-600 leading-relaxed">
            Préparation soignée en atelier et retours simples sous 30 jours.
          </p>
        </div>
      </div>

      <NuxtLink
        to="/products"
        class="col-span-2 group rounded-3xl bg-white border border-stone-200/80 p-6 flex items-center justify-between gap-4 hover:border-teal-700/50 hover:shadow-md transition-all"
      >
        <div>
          <p class="text-xs uppercase tracking-widest text-stone-400 mb-1">Catalogue complet</p>
          <p class="font-serif text-xl text-stone-900">Parcourir vêtements, joaillerie &amp; accessoires</p>
        </div>
        <span class="w-11 h-11 shrink-0 rounded-full bg-stone-100 group-hover:bg-teal-700 group-hover:text-white flex items-center justify-center transition-colors">
          →
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
