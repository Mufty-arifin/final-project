<script setup lang="ts">
import { onMounted, computed } from "vue";
import { useActivityStore } from "../stores/destinationStore";

const activityStore = useActivityStore();

onMounted(() => {
  activityStore.fetchActivities();
});

// ambil 1 data pertama untuk card besar, sisanya untuk kecil
const highlight = computed(() => activityStore.activities[0]);
const others = computed(() => activityStore.activities.slice(1, 4)); // misalnya ambil 3 kecil
</script>

<template>
  <section
    id="hero"
    class="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
  >
    <div
      class="max-w-screen-xl mx-auto px-4 py-28 grid lg:grid-cols-2 gap-10 items-center"
    >
      <!-- Text -->
      <div>
        <h1 class="text-4xl md:text-5xl font-bold leading-tight">
          Temukan <span class="text-yellow-300">Petualangan</span> Baru 🌍
        </h1>
        <p class="mt-6 text-lg text-gray-100">
          Jelajahi destinasi populer, aktivitas seru, dan pengalaman tak
          terlupakan hanya dengan satu klik.
        </p>
        <div class="mt-8 flex gap-4">
          <a
            href="#destination"
            class="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow hover:bg-yellow-300 transition"
          >
            Jelajahi Sekarang
          </a>
          <a
            href="#about"
            class="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-indigo-700 transition"
          >
            Pelajari Lebih
          </a>
        </div>
      </div>

      <!-- Image -->
      <div class="relative">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Travel Hero"
          class="rounded-2xl shadow-lg"
        />
        <div
          class="absolute -bottom-6 -left-6 bg-white text-gray-800 px-6 py-4 rounded-xl shadow-md"
        >
          ✈️ 100+ Destinasi tersedia
        </div>
      </div>
    </div>
  </section>

  <!-- Destinasi -->
  <section id="destination" class="py-16 bg-gray-50">
    <div class="max-w-screen-xl mx-auto px-4">
      <div class="flex justify-between items-center mb-8">
        <h2 class="text-3xl font-bold text-gray-800">Destinasi Populer</h2>
        <router-link to="/destination">
          <a
            href="/destinations"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition"
          >
            Lihat Semua
          </a>
        </router-link>
      </div>

      <!-- Loading / Error -->
      <div v-if="activityStore.loading" class="text-center">
        Loading data...
      </div>
      <div v-else-if="activityStore.error" class="text-center text-red-600">
        {{ activityStore.error }}
      </div>

      <!-- Grid Card -->
      <div v-else class="grid md:grid-cols-2 gap-8">
        <!-- Card Besar -->
        <div
          v-if="highlight"
          class="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
        >
          <img
            :src="
              highlight.imageUrls[0] || 'https://via.placeholder.com/600x400'
            "
            :alt="highlight.title"
            class="w-full h-80 object-cover"
          />
          <div class="p-6">
            <h3 class="text-2xl font-bold">{{ highlight.title }}</h3>
            <p class="text-gray-600 mt-2 line-clamp-4">
              {{ highlight.description }}
            </p>
          </div>
        </div>

        <!-- Card Kecil -->
        <div class="grid sm:grid-cols-2 gap-6">
          <div
            v-for="act in others"
            :key="act.id"
            class="bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden"
          >
            <img
              :src="act.imageUrls[0] || 'https://via.placeholder.com/400x250'"
              :alt="act.title"
              class="w-full h-40 object-cover"
            />
            <div class="p-4">
              <h4 class="text-lg font-semibold">{{ act.title }}</h4>
              <p class="text-gray-600 text-sm mt-1 line-clamp-2">
                {{ act.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
