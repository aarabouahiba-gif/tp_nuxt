<template>
  <div class="min-h-screen bg-[#F7F5F0] flex items-center justify-center px-6">
    <div class="max-w-md w-full bg-white rounded-3xl border border-stone-200/80 p-8 text-center shadow-sm">
      <p class="font-mono text-sm text-teal-700 font-semibold mb-2">
        Erreur {{ error?.statusCode || 404 }}
      </p>
      <h1 class="font-serif text-3xl text-stone-900 mb-3">
        Oups, page introuvable
      </h1>
      <p class="text-sm text-stone-600 leading-relaxed mb-7">
        {{ error?.statusMessage || "L'élément demandé n'existe pas ou n'est plus disponible." }}
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3">
        <button @click="handleClear('/')" class="btn">
          Retour à l'accueil
        </button>
        <button @click="handleClear('/products')" class="btn-ghost">
          Voir le catalogue
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['error'])

const handleClear = (path) => {
  clearError({ redirect: path })
}
</script>
