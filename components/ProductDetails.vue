<template>
  <div class="space-y-6">
    <NuxtLink
      to="/products"
      class="inline-flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
    >
      <span>←</span>
      <span>Retour au catalogue</span>
    </NuxtLink>

    <div class="bg-white rounded-3xl border border-stone-200/80 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
      <div class="bg-[#FAF9F6] p-10 md:p-14 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-200/70">
        <img
          :src="product.image"
          :alt="product.title"
          class="max-h-[380px] w-auto object-contain"
        />
      </div>

      <div class="p-8 md:p-12 flex flex-col justify-between gap-8">
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="inline-block px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs uppercase tracking-wider font-medium">
              {{ product.category }}
            </span>

            <span
              v-if="product.rating"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600"
            >
              <span class="text-amber-500">★</span>
              <span>{{ product.rating.rate }} / 5</span>
              <span class="text-stone-400">({{ product.rating.count }} avis)</span>
            </span>
          </div>

          <h1 class="font-serif text-3xl md:text-4xl text-stone-900 leading-tight">
            {{ product.title }}
          </h1>

          <p class="text-2xl font-semibold text-teal-800">
            ${{ Number(product.price).toFixed(2) }}
          </p>

          <div class="pt-4 border-t border-stone-200">
            <h2 class="text-xs uppercase tracking-widest text-stone-400 font-semibold mb-2.5">
              Description du produit
            </h2>
            <p class="text-stone-600 leading-relaxed text-sm sm:text-base">
              {{ product.description }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            @click="addToCart"
            class="btn !px-6 !py-3 flex-1 sm:flex-none"
          >
            {{ added ? 'Ajouté au panier ✓' : 'Ajouter au panier' }}
          </button>

          <NuxtLink to="/products" class="btn-ghost !px-5 !py-3">
            Continuer les achats
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { product } = defineProps(['product'])

const added = ref(false)
let timer = null

const addToCart = () => {
  added.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    added.value = false
  }, 1800)
}

onBeforeUnmount(() => {
  clearTimeout(timer)
})
</script>
