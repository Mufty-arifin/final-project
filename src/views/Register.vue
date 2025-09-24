<script setup lang="ts">
import { reactive } from "vue";
import { useAuthStore } from "../stores/auth";

const registerForm = reactive({
  name: "",
  email: "",
  password: "",
  passwordRepeat: "",
  phoneNumber: "",
});

const authStore = useAuthStore();

const handleRegister = () => {
  authStore.register({
    name: registerForm.name,
    email: registerForm.email,
    password: registerForm.password,
    passwordRepeat: registerForm.passwordRepeat,
    phoneNumber: registerForm.phoneNumber,
    role: "user",
  });
};

const handleModalOk = () => {
  authStore.handleModalOk("/login"); // redirect ke login setelah sukses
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
        ✨ Travel Register
      </h1>
      <p class="text-center text-gray-600 mb-4">
        Buat akunmu dan mulai perjalanan impianmu 🌍
      </p>

      <!-- Error Message -->
      <p v-if="authStore.errorMessage" class="text-red-500 text-center mb-4">
        {{ authStore.errorMessage }}
      </p>

      <form @submit.prevent="handleRegister" class="space-y-5">
        <div>
          <label
            for="name"
            class="block mb-2 text-sm font-semibold text-gray-700"
          >
            Name
          </label>
          <input
            v-model="registerForm.name"
            type="text"
            id="name"
            placeholder="Enter your name"
            required
            class="w-full p-3 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
          />
        </div>

        <div>
          <label
            for="email"
            class="block mb-2 text-sm font-semibold text-gray-700"
          >
            Email
          </label>
          <input
            v-model="registerForm.email"
            type="email"
            id="email"
            placeholder="Enter your email"
            required
            class="w-full p-3 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
          />
        </div>

        <div>
          <label
            for="password"
            class="block mb-2 text-sm font-semibold text-gray-700"
          >
            Password
          </label>
          <input
            v-model="registerForm.password"
            type="password"
            id="password"
            placeholder="Create a password"
            required
            class="w-full p-3 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
          />
        </div>

        <div>
          <label
            for="passwordRepeat"
            class="block mb-2 text-sm font-semibold text-gray-700"
          >
            Repeat Password
          </label>
          <input
            v-model="registerForm.passwordRepeat"
            type="password"
            id="passwordRepeat"
            placeholder="Repeat your password"
            required
            class="w-full p-3 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
          />
        </div>

        <div>
          <label
            for="phoneNumber"
            class="block mb-2 text-sm font-semibold text-gray-700"
          >
            Phone Number
          </label>
          <input
            v-model="registerForm.phoneNumber"
            type="text"
            id="phoneNumber"
            placeholder="Enter your phone number"
            required
            class="w-full p-3 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-xl transition duration-300 shadow-md"
        >
          Register
        </button>
      </form>

      <p class="text-center text-sm mt-6 text-gray-700">
        Sudah punya akun?
        <router-link to="/login">
          <span class="text-yellow-500 font-semibold hover:underline"
            >Login Sekarang</span
          >
        </router-link>
      </p>
    </div>

    <!-- Modal -->
    <div
      v-if="authStore.showModal"
      class="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
    >
      <div class="bg-white rounded-xl p-6 w-80 shadow-lg text-center">
        <h2 class="text-2xl font-bold mb-4">Registrasi Berhasil 🎉</h2>
        <p class="mb-6">Akun kamu telah berhasil dibuat.</p>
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

<style scoped></style>
