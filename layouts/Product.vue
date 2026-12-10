<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-[#18181B] text-[#F7F5F0]">
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 text-sm">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-stone-300 hover:text-white transition-colors shrink-0"
        >
          <span>←</span>
          <span>Accueil</span>
        </NuxtLink>

        <NuxtLink
          to="/products"
          class="font-serif text-lg tracking-wide text-white truncate"
        >
          L'Échoppe <span class="text-teal-400 text-xs font-sans uppercase tracking-widest ml-1.5 hidden sm:inline">Collection</span>
        </NuxtLink>

        <NuxtLink
          to="/about"
          class="text-stone-300 hover:text-white transition-colors shrink-0"
        >
          À propos
        </NuxtLink>
      </nav>
    </header>

    <main class="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 flex-1">
      <slot />
    </main>

    <footer class="border-t border-stone-200 bg-white/60 py-6">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-stone-600">
        <span class="font-serif text-stone-900">L'Échoppe — Collection</span>
        <ul class="flex items-center gap-6">
          <li><NuxtLink to="/" class="hover:text-teal-700 transition-colors">Accueil</NuxtLink></li>
          <li><NuxtLink to="/about" class="hover:text-teal-700 transition-colors">À propos</NuxtLink></li>
          <li><NuxtLink to="/products" class="hover:text-teal-700 transition-colors">Boutique</NuxtLink></li>
        </ul>
      </div>
    </footer>
  </div>
</template>

<style scoped>
footer .router-link-exact-active {
  @apply text-teal-700 font-semibold;
}
</style>
