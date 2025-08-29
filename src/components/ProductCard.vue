<script setup lang="ts">
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import type { Product } from '../api/axios/product'

const props = defineProps<{ product: Product }>()
const auth = useAuthStore()
const cart = useCartStore()

function formatPrice(value: string | number) {
  return new Intl.NumberFormat('vi-VN').format(Number(value))
}

function addToCart(product: Product) {
  cart.add(product)
  alert(`✅ Đã thêm ${product.name} vào giỏ hàng`)
}
</script>

<template>
  <div class="border rounded-xl shadow hover:shadow-lg p-4 transition">
    <img
      :src="product.image ?? 'https://via.placeholder.com/200x150'"
      :alt="product.name"
      class="w-full h-40 object-cover rounded-lg mb-4"
    />

    <h3 class="text-lg font-semibold">{{ product.name }}</h3>
    <p class="text-gray-600 mb-1">Giá: {{ formatPrice(product.price) }} VND</p>
    <p class="text-sm text-gray-500 mb-2">Còn lại: {{ product.stock }}</p>

    <button
      v-if="auth.isAuthenticated"
      @click="addToCart(product)"
      class="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
    >
      Thêm vào giỏ
    </button>

    <router-link
      v-else
      to="/login"
      class="block w-full text-center py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
    >
      Đăng nhập để mua
    </router-link>
  </div>
</template>
