<script setup lang="ts"></script>

<template>
  <footer class="bg-gray-800 text-white py-6 mt-auto">
    <div
      class="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4"
    >
      <p class="text-sm">&copy; 2025 Travel Journal. All rights reserved.</p>
      <ul class="flex gap-4 text-sm">
        <li>
          <router-link to="/" class="hover:text-blue-400"> Home </router-link>
        </li>
        <li>
          <router-link to="/destination" class="hover:text-blue-400"
            >Destination</router-link
          >
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped></style>
