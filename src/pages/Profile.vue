<template>
  <div v-if="loading" class="text-center py-10">Loading...</div>

  <div v-else class="max-w-md mx-auto bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6">
    <div class="flex flex-col items-center">
      <div class="mt-2 w-full flex items-center justify-center gap-2">
        <input
          v-if="editing"
          v-model="editName"
          class="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <h2 v-else class="text-2xl font-semibold text-gray-900">{{ user.name }}</h2>

        <button
          v-if="!editing"
          @click="startEdit"
          class="ml-2 text-sm px-2 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition-colors"
        >
          Edit
        </button>
        <button
          v-else
          @click="saveEdit"
          class="ml-2 text-sm px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          Save
        </button>
      </div>

      <p class="text-gray-500 mt-2">{{ user.role }}</p>
      <p class="text-gray-400 text-sm mt-1">{{ user.email }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { meApi } from '../api/axios/auth';
import api from '../api/index';

const user = ref<any>(null);
const loading = ref(true);
const editing = ref(false);
const editName = ref('');

const fetchProfile = async () => {
  loading.value = true;
  try {
    const res = await meApi();
    user.value = res.data;
    editName.value = res.data.name;
  } catch (e) {
    console.log(e);
  } finally {
    loading.value = false;
  }
};

const startEdit = () => {
  editing.value = true;
};

const saveEdit = async () => {
  try {
    const res = await api.put(`/user/${user.value.id}`, { name: editName.value });
    user.value.name = res.data.name ?? editName.value;
    editing.value = false; 
  } catch (e) {
    console.log(e);
  }
};

fetchProfile();
</script>
