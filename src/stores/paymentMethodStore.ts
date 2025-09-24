import { defineStore } from "pinia";
import { ref } from "vue";

export const usePaymentMethodStore = defineStore("paymentMethod", () => {
  const paymentMethods = ref<{ id: string; name: string }[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchPaymentMethods = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(
        "https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/payment-methods",
        {
          headers: {
            "Content-Type": "application/json",
            apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
            Authorization: "Bearer " + localStorage.getItem("auth_token"),
          },
        }
      );
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.message || "Failed to fetch payment methods");
      paymentMethods.value = data.data;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  return { paymentMethods, loading, error, fetchPaymentMethods };
});
