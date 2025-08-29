<template>
  <div class="p-6 max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold mb-4">Lịch sử đơn hàng</h1>

    <div class="flex gap-4 mb-4">
      <input type="date" v-model="filters.from" class="border rounded px-2 py-1" />
      <input type="date" v-model="filters.to" class="border rounded px-2 py-1" />
      <button @click="fetchOrders" class="px-4 py-2 bg-blue-500 text-white rounded">Lọc</button>
    </div>

    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-gray-200">
          <th class="border p-2">Ngày mua</th>
          <th class="border p-2">Sản phẩm</th>
          <th class="border p-2">Số lượng</th>
          <th class="border p-2">Giá</th>
          <th class="border p-2">Tổng</th>
          <th class="border p-2">Trạng thái</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="orders.data.length > 0" v-for="order in orders.data" :key="order.id">
          <td class="border p-2">{{ order.created_at }}</td>
          <td class="border p-2">{{ order.product.name }}</td>
          <td class="border p-2">{{ order.quantity }}</td>
          <td class="border p-2">{{ order.product.price.toLocaleString() }}</td>
          <td class="border p-2">{{ order.total.toLocaleString() }}</td>
          <td class="border p-2">{{ order.status }}</td>
        </tr> 
        <tr v-else>
          <td colspan="6" class="text-center p-4 text-gray-500">Không có đơn hàng nào.</td>
        </tr>
      </tbody>
    </table>

    <div class="mt-4 flex justify-center gap-2">
      <button
        v-for="page in orders.last_page"
        :key="page"
        @click="fetchOrders(page)"
        :class="page === orders.current_page ? 'bg-blue-500 text-white' : 'bg-gray-200'"
        class="px-3 py-1 rounded"
      >
        {{ page }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { getOrders } from '../api/axios/order'

const filters = ref<{from?: string, to?: string}>({})
const orders = ref<any>({
  data: [],
  current_page: 1,
  last_page: 1,
})

const fetchOrders = async (page = 1) => {
  const res = await getOrders({ ...filters.value, page })
  orders.value = res.data
}

fetchOrders()
</script>
