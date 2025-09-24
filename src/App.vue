<script setup lang="ts">
import { useRoute } from "vue-router";
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";

const route = useRoute();
</script>

<template>
  <div>
    <Navbar v-if="!['/login', '/register'].includes(route.path)" />
    <router-view />
    <Footer
      v-if="
        !(
          ['/login', '/register', '/destination', '/cart', '/transaction'].includes(
            route.path
          ) || route.path.startsWith('/destinationdetails/')
        )
      "
    />
  </div>
</template>

<style scoped></style>
