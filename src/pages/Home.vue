<template>
  <div class="home p-6">
    <section
      class="text-center py-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg"
    >
      <h1 class="text-4xl font-bold mb-4">Chào mừng đến với Vue Shop </h1>
      <router-link
        to="/checkout"
        class="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
      >
        Đi tới giỏ hàng
      </router-link>
    </section>

    <section class="mt-8 flex gap-4">
      <input
        v-model="search"
        type="text"
        placeholder="Tìm sản phẩm..."
        class="px-4 py-2 border rounded-lg w-1/3"
      />
      <input
        v-model.number="minPrice"
        type="number"
        placeholder="Giá từ"
        class="px-4 py-2 border rounded-lg w-1/4"
      />
      <input
        v-model.number="maxPrice"
        type="number"
        placeholder="Giá đến"
        class="px-4 py-2 border rounded-lg w-1/4"
      />
      <button
        @click="loadProducts(1)"
        class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Lọc
      </button>
    </section>

    <section class="mt-12">
      <h2 class="text-2xl font-semibold mb-6">Sản phẩm nổi bật</h2>

      <div v-if="loading" class="text-center text-gray-500">Đang tải...</div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProductCard
          v-for="(product, index) in products"
          :key="index"
          :product="product"
          @add-to-cart="addToCart"
        />
      </div>
    </section>

    <section class="mt-8 flex justify-center gap-2">
      <button
        :disabled="!pagination.prev_page_url"
        @click="loadProducts(pagination.current_page - 1)"
        class="px-3 py-2 border rounded-lg"
      >
        Prev
      </button>

      <button
        v-for="page in pagination.last_page"
        :key="page"
        @click="loadProducts(page)"
        :class="[
          'px-3 py-2 border rounded-lg',
          page === pagination.current_page ? 'bg-blue-500 text-white' : ''
        ]"
      >
        {{ page }}
      </button>

      <button
        :disabled="!pagination.next_page_url"
        @click="loadProducts(pagination.current_page + 1)"
        class="px-3 py-2 border rounded-lg"
      >
        Next
      </button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import ProductCard from "../components/ProductCard.vue"
import type { Product } from "../api/axios/product"
import { fetchProducts } from "../api/axios/product"

const products = ref<Product[]>([])
const loading = ref(false)
const pagination = ref<any>({
  current_page: 1,
  last_page: 1,
  next_page_url: null,
  prev_page_url: null,
})

const search = ref("")
const minPrice = ref<number | null>(null)
const maxPrice = ref<number | null>(null)

async function loadProducts(page = 1) {
  loading.value = true
  try {
    const res = await fetchProducts({
      search: search.value,
      min: minPrice.value || undefined,
      max: maxPrice.value || undefined,
      page,
      per_page: 6,
    })

    products.value = res.data
    pagination.value = res
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

function addToCart(product: Product) {
  alert(`Đã thêm ${product.name} vào giỏ hàng 🛒`)
}

onMounted(() => {
  loadProducts()
})
</script>
