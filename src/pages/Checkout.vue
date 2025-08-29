<template>
  <div class="checkout p-6 max-w-3xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">🛒 Giỏ hàng của bạn</h1>

    <div v-if="cart.items.length === 0" class="text-gray-500">
      Giỏ hàng đang trống. 
      <router-link to="/" class="text-blue-500 underline">Mua sắm ngay</router-link>.
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="item in cart.items"
        :key="item.id"
        class="flex items-center justify-between bg-white p-4 rounded-lg shadow"
      >
        <div>
          <h2 class="font-semibold text-lg">{{ item.name }}</h2>
          <p class="text-gray-500">Giá: {{ formatPrice(item.price) }} đ</p>
          <p class="text-gray-500">Số lượng: {{ item.quantity }}</p>
        </div>
        <div class="flex items-center gap-4">
          <p class="font-bold text-blue-600">
            {{ formatPrice(item.price * item.quantity) }} đ
          </p>
          <button
            @click="cart.remove(item.id)"
            class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Xóa
          </button>
        </div>
      </div>

      <div class="flex justify-between items-center mt-6 border-t pt-4">
        <h2 class="text-xl font-semibold">Tổng cộng:</h2>
        <span class="text-2xl font-bold text-green-600">
          {{ formatPrice(cart.total) }} đ
        </span>
      </div>

      <div class="flex justify-end gap-4 mt-4">
        <button
          @click="cart.clear"
          class="px-4 py-2 border rounded hover:bg-gray-100"
        >
          Xóa giỏ hàng
        </button>
        <button
          @click="checkout"
          class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Đặt hàng ngay
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from "../stores/cart";
import { useAuthStore } from "../stores/auth";
import { createOrder, type OrderItem } from "../api/axios/order";

const cart = useCartStore();
const auth = useAuthStore();

function formatPrice(value: number) {
  return new Intl.NumberFormat("vi-VN").format(value);
}

async function checkout() {
  if (!auth.isAuthenticated) {
    alert("Bạn phải đăng nhập để đặt hàng!");
    return;
  }

  if (cart.items.length === 0) {
    alert("Giỏ hàng trống!");
    return;
  }

  const payload: { items: OrderItem[] } = {
    items: cart.items.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
    })),
  };

  try {
    const res = await createOrder(payload);
    alert(" Đặt hàng thành công!");
    console.log(res.data.orders); 

    cart.clear();
  } catch (err: any) {
    console.error(err.response?.data || err);
    alert(" Đặt hàng thất bại!");
  }
}
</script>
