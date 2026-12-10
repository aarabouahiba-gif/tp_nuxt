<template>
  <article class="group bg-white rounded-2xl border border-stone-200/80 p-4 flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-900/5">
    <div>
      <NuxtLink
        :to="`/products/${product.id}`"
        class="bg-[#FAF9F6] rounded-xl h-48 p-5 flex items-center justify-center overflow-hidden mb-4"
      >
        <img
          :src="product.image"
          :alt="product.title"
          class="thumb object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </NuxtLink>

      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] uppercase tracking-wider text-stone-400 font-medium truncate">
          {{ product.category }}
        </span>
        <span class="text-sm font-semibold text-teal-800 shrink-0">
          ${{ Number(product.price).toFixed(2) }}
        </span>
      </div>

      <h3 class="text-sm font-semibold text-stone-800 leading-snug line-clamp-2 min-h-[2.5rem]">
        {{ product.title }}
      </h3>
    </div>

    <NuxtLink :to="`/products/${product.id}`" class="btn w-full mt-4">
      Voir les détails
    </NuxtLink>
  </article>
</template>

<script setup>
const { product } = defineProps(['product'])
</script>

<style scoped>
.thumb {
  max-height: 130px;
  max-width: 120px;
  margin: 0 auto;
}
</style>
