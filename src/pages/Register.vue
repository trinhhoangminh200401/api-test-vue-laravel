<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Register</h2>

      <form @submit.prevent="handleRegister">
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Name</label>
          <input
            v-model="name"
            type="text"
            required
            class="w-full p-2 border rounded-md focus:outline-none focus:ring focus:border-blue-400"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full p-2 border rounded-md focus:outline-none focus:ring focus:border-blue-400"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-2">Password</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full p-2 border rounded-md focus:outline-none focus:ring focus:border-blue-400"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
        >
          Register
        </button>
      </form>

      <p class="text-center mt-4">
        Already have an account?
        <router-link to="/login" class="text-blue-600 hover:underline">
          Login
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { registerApi } from '../api/axios/auth'
const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')

const handleRegister = async () => {
  try {
    const result = await registerApi({
      name: name.value,
      email: email.value,
      password: password.value,
    });

    alert(result.data.message);

    router.push('/login');

    console.log(result.data);
  } catch (error: any) {
    alert(error.response?.data?.message || 'Đã xảy ra lỗi');
    console.error(error);
  }
};

</script>
