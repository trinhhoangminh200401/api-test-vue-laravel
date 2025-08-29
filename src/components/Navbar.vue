<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth_store = useAuthStore()
const openDropdown = ref(false)

function toggleDropdown() {
  openDropdown.value = !openDropdown.value
}

function logout() {
  auth_store.logout()
  openDropdown.value = false
}
</script>

<template>
  <div class="flex justify-between items-center bg-gray-800 shadow-md">
    <nav class="p-4 text-white flex gap-6">
      <router-link to="/" class="hover:underline transition">Home</router-link>
      <router-link to="/checkout" class="hover:underline transition">Checkout</router-link>
      <router-link to="/history" class="hover:underline transition">History</router-link>
    </nav>

    <nav class="p-4 text-white relative">
      <div v-if="auth_store.user" class="relative">
        <button @click="toggleDropdown"
          class="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-200">
          Xin chào, <span class="font-semibold">{{ auth_store.user.name }}</span>
          <svg class="w-4 h-4 transform" :class="{ 'rotate-180': openDropdown }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <transition name="fade">
          <div v-if="openDropdown"
            class="absolute right-0 mt-2 w-44 bg-white text-black rounded-lg shadow-lg overflow-hidden border border-gray-200 z-50">
            <router-link to="/profile"
              class="block px-4 py-2 hover:bg-gray-100 transition duration-200">Profile</router-link>
            <button @click="logout"
              class="w-full text-left px-4 py-2 hover:bg-gray-100 transition duration-200">Logout</button>
          </div>
        </transition>
      </div>

      <router-link v-else to="/login" class="hover:underline transition">Login</router-link>
    </nav>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
