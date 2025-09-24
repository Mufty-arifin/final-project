<script setup lang="ts">
import { onMounted } from "vue";
import { useActivityStore } from "../stores/destinationStore";
import router from "../router";





const activityStore = useActivityStore();


onMounted(() => {
  activityStore.fetchActivities();
});

const goToDetail = (id: string) => {
  router.push(`/destinationdetails/${id}`);
};


</script>

<template>
  <section
    class="pt-20 pb-16 bg-gradient-to-b from-blue-50 via-white to-blue-50"
  >
    <div class="max-w-7xl mx-auto px-4">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1
          class="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight"
        >
          🌍 DESTINATION
        </h1>
        <p class="text-gray-600 mt-3 text-lg max-w-2xl mx-auto">
          Temukan aktivitas menarik untuk liburanmu dan buat pengalaman tak
          terlupakan ✨
        </p>
      </div>

      <!-- Error -->
      <div v-if="activityStore.error" class="text-red-500 text-center mb-6">
        {{ activityStore.error }}
      </div>

      <!-- Skeleton Loading -->
      <div
        v-if="activityStore.loading"
        class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        <div
          v-for="n in 6"
          :key="n"
          class="bg-white rounded-3xl shadow-lg overflow-hidden animate-pulse"
        >
          <!-- Skeleton gambar -->
          <div class="w-full h-56 bg-gray-200"></div>

          <!-- Skeleton content -->
          <div class="p-6 space-y-3">
            <div class="h-5 bg-gray-200 rounded w-3/4"></div>
            <div class="h-4 bg-gray-200 rounded w-full"></div>
            <div class="h-4 bg-gray-200 rounded w-5/6"></div>
            <div class="flex justify-between items-center mt-4">
              <div class="h-5 bg-gray-200 rounded w-24"></div>
              <div class="h-9 bg-gray-200 rounded-xl w-20"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid Cards -->
      <div v-else class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="activity in activityStore.activities"
          :key="activity.id"
          class="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
        >
          <!-- Gambar -->
          <div class="relative">
            <img
              :src="activity.imageUrls?.[0]"
              :alt="activity.title"
              class="w-full h-56 object-cover"
            />
            <span
              class="absolute bottom-3 left-3 bg-white/90 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full shadow-md"
            >
              📍 {{ activity.location }}
            </span>
          </div>

          <!-- Content -->
          <div class="p-6">
            <h2 class="text-xl font-bold text-gray-800 mb-2">
              {{ activity.title }}
            </h2>
            <p class="text-gray-600 text-sm mb-3 line-clamp-3">
              {{ activity.description }}
            </p>

            <!-- Harga -->
           <div class="flex items-center justify-between">
          <p class="text-lg font-bold text-green-600">
            Rp {{ activity.price.toLocaleString('id-ID') }}
          </p>
          <div class="flex gap-2">
            <button
              @click="goToDetail(activity.id)"
              class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:opacity-90 transition"
            >
              View Detail
            </button>
          </div>
        </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
