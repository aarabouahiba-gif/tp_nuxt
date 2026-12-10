<template>
  <section class="space-y-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
      <div>
        <p class="text-xs uppercase tracking-widest text-teal-700 font-semibold mb-2">
          Collection
        </p>
        <h1 class="font-serif text-3xl sm:text-4xl text-stone-900">
          Nos produits
        </h1>
      </div>

      <div v-if="categories.length" class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="selectedCategory = 'all'"
          :class="[
            'px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors',
            selectedCategory === 'all'
              ? 'bg-stone-900 text-white'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
          ]"
        >
          Tous ({{ products?.length || 0 }})
        </button>

        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          @click="selectedCategory = cat"
          :class="[
            'px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition-colors',
            selectedCategory === cat
              ? 'bg-teal-700 text-white'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
          ]"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div v-if="pending" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="n in 8"
        :key="n"
        class="bg-white rounded-2xl border border-stone-200/70 p-4 h-80 animate-pulse flex flex-col justify-between"
      >
        <div class="bg-stone-100 rounded-xl h-48"></div>
        <div class="space-y-2">
          <div class="h-3 bg-stone-100 rounded w-1/2"></div>
          <div class="h-4 bg-stone-100 rounded w-5/6"></div>
        </div>
        <div class="h-9 bg-stone-100 rounded-xl"></div>
      </div>
    </div>

    <div
      v-else-if="error"
      class="rounded-2xl bg-white border border-red-200 p-8 text-center max-w-lg mx-auto"
    >
      <p class="font-serif text-xl text-stone-900 mb-2">
        Impossible de charger les produits
      </p>
      <p class="text-sm text-stone-600 mb-5">
        Le catalogue est momentanément indisponible. Merci de réessayer dans un instant.
      </p>
      <button type="button" @click="refresh()" class="btn">
        Réessayer
      </button>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <ProductCard
        v-for="p in filteredProducts"
        :key="p.id"
        :product="p"
      />
    </div>
  </section>
</template>

<script setup>
definePageMeta({
  layout: 'product'
})

const { data: products, pending, error, refresh } = await useFetch('https://fakestoreapi.com/products')

const selectedCategory = ref('all')

const categories = computed(() => {
  if (!products.value) return []
  return [...new Set(products.value.map((item) => item.category))]
})

const filteredProducts = computed(() => {
  if (!products.value) return []
  if (selectedCategory.value === 'all') return products.value
  return products.value.filter((item) => item.category === selectedCategory.value)
})
</script>
