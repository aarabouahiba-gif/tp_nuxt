<template>
  <div>
    <ProductDetails v-if="product" :product="product" />
  </div>
</template>

<script setup>
const { id } = useRoute().params

definePageMeta({
  layout: 'product'
})

const uri = `https://fakestoreapi.com/products/${id}`

const { data: product } = await useFetch(uri, {
  key: `product-${id}`
})

if (!product.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Product does not exist',
    fatal: true
  })
}
</script>
