<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { useCartStore } from "../stores/cartStore";
import { useRoute, useRouter } from "vue-router";

const cartStore = useCartStore();
const { carts } = storeToRefs(cartStore);
const isOpen = ref(false);
const route = useRoute();
const router = useRouter();

// Modal logout
const showLogoutModal = ref(false);

const logout = () => {
  showLogoutModal.value = true; // tampilkan modal konfirmasi
};

const confirmLogout = () => {
  localStorage.removeItem("auth_token");
  showLogoutModal.value = false;
  router.push({ name: "Login" });
};

const cancelLogout = () => {
  showLogoutModal.value = false;
};

// Saat mount, ambil data cart dari API
onMounted(() => {
  cartStore.getCart();
});

watch(
  () => route.fullPath,
  (newPath) => {
    if (newPath === "/cart") {
      cartStore.getCart();
    }
  }
);
</script>

<template>
  <nav
    class="bg-white dark:bg-gray-900 shadow-md fixed w-full z-20 top-0 left-0 border-b border-gray-200 dark:border-gray-700"
  >
    <div class="max-w-screen-xl flex items-center justify-between mx-auto p-4">
      <!-- Logo -->
      <a
        href="#"
        class="flex items-center space-x-3 transition-transform hover:scale-105"
      >
        <img
          src="https://flowbite.com/docs/images/logo.svg"
          class="h-8"
          alt="Logo"
        />
        <span
          class="self-center text-2xl font-bold whitespace-nowrap bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Travel
        </span>
      </a>

      <!-- Menu (desktop) -->
      <div class="hidden md:flex md:flex-1 md:justify-center">
        <ul class="flex flex-row space-x-10 font-medium items-center">
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/destination">Destination</router-link></li>
        </ul>
      </div>

      <div class="flex items-center space-x-3">
        <!-- Cart -->
        <router-link to="/cart">
          <button
            @click="cartStore.getCart()"
            class="relative inline-flex items-center p-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m13-9l2 9m-5-4a2 2 0 11-4 0 2 2 0z"
              />
            </svg>
            <span
              class="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full"
            >
              {{ carts.length }}
            </span>
          </button>
        </router-link>

        <!-- Logout -->
        <button
          @click="logout"
          class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>

        <!-- Hamburger -->
        <button
          @click="isOpen = !isOpen"
          class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-600 rounded-lg md:hidden hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          <svg
            class="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Menu (mobile) -->
    <div
      :class="[isOpen ? 'block' : 'hidden']"
      class="md:hidden w-full transition-all duration-300 ease-in-out"
    >
      <ul
        class="font-medium flex flex-col items-center space-y-2 p-4 bg-gray-50 dark:bg-gray-800 rounded-b-lg shadow-md"
      >
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/destination">Destination</router-link></li>
        <li>
          <button
            @click="logout"
            class="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </li>
      </ul>
    </div>

    <!-- Logout Modal -->
    <!-- Logout Modal -->
    <div
      v-if="showLogoutModal"
      class="fixed inset-0 flex items-center justify-center z-50"
    >
      <!-- Background blur -->
      <div
        class="absolute inset-0 bg-opacity-30 backdrop-blur-sm"
      ></div>

      <!-- Modal box -->
      <div
        class="relative bg-white dark:bg-gray-900 rounded-xl shadow-xl w-80 max-w-sm p-6 flex flex-col items-center"
      >
        <svg
          class="w-12 h-12 text-red-500 mb-4"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M17 16l4-4m0 0l-4-4m4 4H7"
          />
        </svg>

        <h2
          class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2 text-center"
        >
          Logout Confirmation
        </h2>
        <p class="text-sm text-gray-600 dark:text-gray-300 text-center mb-6">
          Apakah kamu yakin ingin logout dari akunmu?
        </p>

        <div class="flex w-full justify-between">
          <button
            @click="cancelLogout"
            class="px-4 py-2 w-1/2 mr-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium"
          >
            Cancel
          </button>
          <button
            @click="confirmLogout"
            class="px-4 py-2 w-1/2 ml-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
