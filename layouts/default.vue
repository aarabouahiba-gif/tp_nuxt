<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-30 border-b border-stone-200/80 bg-[#F7F5F0]/85 backdrop-blur-md">
      <nav class="container mx-auto px-6 py-4 flex items-center justify-between">
        <NuxtLink to="/" class="inline-flex items-center gap-2.5 group">
          <span class="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center font-serif text-lg group-hover:bg-stone-900 transition-colors">
            É
          </span>
          <span class="font-serif text-xl tracking-tight text-stone-900">L'Échoppe</span>
        </NuxtLink>

        <ul class="flex items-center gap-6 text-sm font-medium text-stone-600">
          <li>
            <NuxtLink to="/" class="hover:text-stone-900 transition-colors">
              Accueil
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about" class="hover:text-stone-900 transition-colors">
              À propos
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/products" class="btn !py-2 !px-4">
              Boutique
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <main class="container mx-auto px-6 py-12 flex-1">
      <slot />
    </main>

    <footer class="border-t border-stone-200/80 py-6 text-xs text-stone-500">
      <div class="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>ENSAS • GIIA — TP 1 Nuxt 3 &amp; Tailwind CSS</p>
        <p>Catalogue propulsé par FakeStoreAPI</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.router-link-exact-active:not(.btn) {
  @apply text-teal-700 font-semibold;
}
</style>
