<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useActivityStore } from "../stores/destinationStore";
import { useCartStore } from "../stores/cartStore";

const route = useRoute();
const activityStore = useActivityStore();
const cartStore = useCartStore();

// Quantity reactive
const quantity = ref(1);

// Load activity
onMounted(() => {
  const id = route.params.id as string;
  activityStore.fetchActivityById(id);
});

// Increment / Decrement
const increment = () => {
  quantity.value = quantity.value + 1;
};

const decrement = () => {
  if (quantity.value > 1) quantity.value = quantity.value - 1;
};

// Add to cart
const handleAddToCart = async () => {
  if (!activityStore.selectedActivity) return;
  await cartStore.addToCart(activityStore.selectedActivity.id, quantity.value);
};
</script>

<template>
  <section
    class="pt-24 pb-16 bg-gradient-to-b from-white to-blue-50 min-h-screen"
  >
    <div
      v-if="activityStore.loading"
      class="flex justify-center items-center h-64"
    >
      <span class="animate-pulse text-gray-500 text-lg"
        >Loading destination...</span
      >
    </div>

    <div
      v-else-if="activityStore.error"
      class="text-center text-red-500 font-semibold py-10"
    >
      {{ activityStore.error }}
    </div>

    <div
      v-else-if="activityStore.selectedActivity"
      class="max-w-6xl mx-auto px-6"
    >
      <div class="grid md:grid-cols-2 gap-12 items-start">
        <!-- Left: Image gallery -->
        <div>
          <img
            :src="activityStore.selectedActivity.imageUrls[0]"
            alt="Main image"
            class="w-full rounded-2xl shadow-lg object-cover h-96"
          />
        </div>

        <!-- Right: Details -->
        <div>
          <h1 class="text-3xl font-bold text-gray-800 mb-3">
            {{ activityStore.selectedActivity.title }}
          </h1>
          <p class="text-2xl font-extrabold text-blue-700 mb-6">
            Rp
            {{ activityStore.selectedActivity.price.toLocaleString("id-ID") }}
          </p>

          <!-- Quantity selector -->
          <div class="flex items-center gap-4 mb-4">
            <button
              type="button"
              @click="decrement"
              class="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              -
            </button>

            <input
              type="text"
              class="w-12 text-center border rounded-lg"
              v-model.number="quantity"
              readonly
            />

            <button
              type="button"
              @click="increment"
              class="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              +
            </button>
          </div>

          <button
            class="bg-green-600 text-white px-4 py-2 rounded-xl shadow hover:opacity-90 transition"
            @click="handleAddToCart"
          >
            Add to Cart 🛒
          </button>
          <p v-if="cartStore.error" class="text-red-500 mt-2">
            {{ cartStore.error }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
