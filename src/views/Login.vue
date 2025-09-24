<script setup lang="ts">
import { reactive } from "vue";
import { useAuthStore } from "../stores/auth";

const loginForm = reactive({
  email: "",
  password: "",
});

const authStore = useAuthStore();

const handleLogin = () => {
  authStore.login(loginForm.email, loginForm.password);
};

const handleModalOk = () => {
  authStore.handleModalOk();
};
</script>

<template>
  <div
    class="min-h-screen w-full flex items-center justify-center bg-cover bg-center"
    style="
      background-image: url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1950&q=80');
    "
  >
    <div
      class="bg-white/70 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-md"
    >
      <h1 class="text-4xl font-extrabold text-gray-800 mb-4 text-center">
        🌍 Travel Login
      </h1>
      <p class="text-center text-gray-600 mb-4">
        Temukan destinasi impianmu bersama kami ✈️
      </p>

      <!-- Error Message -->
      <p v-if="authStore.errorMessage" class="text-red-500 text-center mb-4">
        {{ authStore.errorMessage }}
      </p>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label
            for="email"
            class="block mb-2 text-sm font-semibold text-gray-700"
            >Email</label
          >
          <input
            v-model="loginForm.email"
            type="text"
            id="email"
            placeholder="Masukkan email"
            required
            class="w-full p-4 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
          />
        </div>

        <div>
          <label
            for="password"
            class="block mb-2 text-sm font-semibold text-gray-700"
            >Password</label
          >
          <input
            v-model="loginForm.password"
            type="password"
            id="password"
            placeholder="Masukkan password"
            required
            class="w-full p-4 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-xl transition duration-300 shadow-md"
        >
          Login
        </button>
      </form>

      <p class="text-center text-sm mt-6 text-gray-700">
        Belum punya akun?
        <router-link to="/register">
          <span class="text-yellow-500 font-semibold hover:underline"
            >Daftar Sekarang</span
          >
        </router-link>
      </p>
    </div>

    <!-- Modal Login Sukses (pindah ke level root) -->
    <div
      v-if="authStore.showModal"
      class="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
    >
      <div class="bg-white rounded-xl p-6 w-80 shadow-lg text-center">
        <h2 class="text-2xl font-bold mb-4">Login Berhasil 🎉</h2>
        <p class="mb-6">Selamat datang, kamu berhasil login.</p>
        <button
          @click="handleModalOk"
          class="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded-xl"
        >
          OK
        </button>
      </div>
    </div>
  </div>
</template>
