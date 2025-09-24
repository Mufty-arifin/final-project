import { defineStore } from "pinia";
import { ref } from "vue";

interface Activity {
  id: string;
  title: string;
  location: string;
  description: string;
  imageUrls: string[];
  price: number;
}

export const useActivityStore = defineStore("activity", () => {
  const activities = ref<Activity[]>([]);
  const selectedActivity = ref<Activity | null>(null);
  const error = ref("");
  const loading = ref(false);

  const fetchActivities = async () => {
    loading.value = true;
    error.value = "";
    try {
      const res = await fetch(
        "https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/activities",
        {
          headers: {
            apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
            Authorization: "Bearer " + localStorage.getItem("auth_token"),
          },
        }
      );

      const data = await res.json();
      if (!data.data) throw new Error(data.message || "Data tidak ditemukan");

      activities.value = data.data.map((item: any) => ({
        id: item.id,
        title: item.title,
        location: item.location,
        description: item.description,
        imageUrls: item.imageUrls || [],
        price: item.price,
      }));
    } catch (err: any) {
      error.value = err.message;
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  const fetchActivityById = async (id: string) => {
    loading.value = true;
    error.value = "";
    selectedActivity.value = null;
    try {
      const res = await fetch(
        `https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/activity/${id}`,
        {
          headers: {
            apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
            Authorization: "Bearer " + localStorage.getItem("auth_token"),
          },
        }
      );

      const data = await res.json();
      if (!data.data) throw new Error(data.message || "Detail tidak ditemukan");

      selectedActivity.value = {
        id: data.data.id,
        title: data.data.title,
        location: data.data.location,
        description: data.data.description,
        imageUrls: data.data.imageUrls || [],
        price: data.data.price,
      };
    } catch (err: any) {
      error.value = err.message;
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  return {
    activities,
    selectedActivity,
    error,
    loading,
    fetchActivities,
    fetchActivityById,
  };
});
