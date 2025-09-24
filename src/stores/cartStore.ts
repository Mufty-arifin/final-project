// stores/cartStore.ts
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export interface Activity {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrls: string[];
}

export interface CartItem {
  id: string;
  userId: string;
  activityId: string;
  quantity: number;
  createdAt: string;
  updatedAt: string;
  activity: Activity;
}

export const useCartStore = defineStore("cart", () => {
  const carts = ref<CartItem[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const apiKey = "24405e01-fbc1-45a5-9f5a-be13afcd757c";
  const baseUrl = "https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1";
  const token = localStorage.getItem("auth_token");

  const getCart = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`${baseUrl}/carts`, {
        headers: { apiKey, Authorization: "Bearer " + token },
      });
      const data = await res.json();
      carts.value = data.data || [];
    } catch (err: any) {
      error.value = err.message || "Failed to fetch cart";
    } finally {
      loading.value = false;
    }
  };

  const addToCart = async (activityId: string, quantity = 1) => {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`${baseUrl}/add-cart`, {
        method: "POST",
        headers: { apiKey, Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ activityId, quantity }),
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const resp = await res.json();
      carts.value.push(resp.data);
      return resp;
    } catch (err: any) {
      error.value = err.message || "Failed to add to cart";
    } finally {
      loading.value = false;
    }
  };

  const deleteCartItem = async (cartItemId: string) => {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`${baseUrl}/delete-cart/${cartItemId}`, {
        method: "DELETE",
        headers: { apiKey, Authorization: "Bearer " + token },
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      carts.value = carts.value.filter((item) => item.id !== cartItemId);
      return await res.json();
    } catch (err: any) {
      error.value = err.message || "Failed to delete cart item";
    } finally {
      loading.value = false;
    }
  };

  const decreaseQuantity = async (cartItem: any) => {
    if (cartItem.quantity > 1) {
      cartItem.quantity -= 1;
      await updateQuantity(cartItem);
    } else {
      await deleteCartItem(cartItem.id);
    }
  };

  const increaseQuantity = async (cartItem: any) => {
    cartItem.quantity += 1;
    await updateQuantity(cartItem);
  };

  const updateQuantity = async (cartItem: any) => {
    try {
      await fetch(`${baseUrl}/update-cart/${cartItem.id}`, {
        method: "PATCH",
        headers: { apiKey, Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: cartItem.quantity }),
      });
    } catch (err) {
      console.error("Failed to update quantity", err);
    }
  };

  const removeSelected = (ids: string[]) => {
    carts.value = carts.value.filter((cart) => !ids.includes(cart.id));
  };
  const deleteAll = async (cartItem: any) => { await deleteCartItem(cartItem.id); };

  return {
    carts,
    loading,
    error,
    getCart,
    addToCart,
    deleteCartItem,
    decreaseQuantity,
    increaseQuantity,
    removeSelected,
    deleteAll,
    cartCount: computed(() => carts.value.length),
  };
});
