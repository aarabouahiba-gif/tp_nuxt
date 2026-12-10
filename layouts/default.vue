<template>
  <div class="min-h-screen flex flex-col">
    <header class="border-b border-stone-200/80 bg-[#F7F5F0]">
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <NuxtLink to="/" class="inline-flex items-center gap-2.5 group shrink-0">
          <span class="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center font-serif text-lg group-hover:bg-stone-900 transition-colors">
            É
          </span>
          <span class="font-serif text-xl tracking-tight text-stone-900">L'Échoppe</span>
        </NuxtLink>

        <ul class="flex items-center gap-4 sm:gap-6 text-sm font-medium text-stone-600 shrink-0">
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
            <NuxtLink to="/products" class="btn !py-2 !px-3.5 sm:!px-4">
              Boutique
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <main class="max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 flex-1">
      <slot />
    </main>

    <footer class="border-t border-stone-200/80 py-6 text-xs text-stone-500">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {{ new Date().getFullYear() }} L'Échoppe — Maison d'essentiels choisis</p>
        <p>Expédition soignée • Retours sous 30 jours</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.router-link-exact-active:not(.btn) {
  @apply text-teal-700 font-semibold;
}
</style>
