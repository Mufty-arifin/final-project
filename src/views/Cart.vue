<script setup lang="ts">
import { onMounted, computed, ref } from "vue";
import { storeToRefs } from "pinia";
import { useCartStore } from "../stores/cartStore";
import { useTransactionStore } from "../stores/transactionStore";
import { usePaymentMethodStore } from "../stores/paymentMethodStore";

const cartStore = useCartStore();
const transactionStore = useTransactionStore();
const paymentMethodStore = usePaymentMethodStore();

const { carts, loading, error } = storeToRefs(cartStore);

const selectedCartIds = ref<string[]>([]);
const selectedPaymentMethod = ref<string | null>(null);
const checkoutLoading = ref(false);

onMounted(() => {
  cartStore.getCart();
  paymentMethodStore.fetchPaymentMethods();
});

// Quantity
const handleIncrease = (cart: any) => cartStore.increaseQuantity(cart);
const handleDecrease = (cart: any) => cartStore.decreaseQuantity(cart);

// Hapus item
const handleDeleteAll = (cart: any) => {
  if (confirm("Are you sure you want to remove all of this item?")) {
    cartStore.deleteAll(cart);
    selectedCartIds.value = selectedCartIds.value.filter(
      (id) => id !== cart.id
    );
  }
};

// Total harga
const totalPrice = computed(() =>
  carts.value
    .filter((cart) => selectedCartIds.value.includes(cart.id))
    .reduce(
      (sum, cart) => sum + (cart.activity?.price || 0) * (cart.quantity || 1),
      0
    )
);

// Checkout
const handleCheckout = async () => {
  if (!selectedPaymentMethod.value) {
    alert("Pilih metode pembayaran terlebih dahulu!");
    return;
  }

  if (selectedCartIds.value.length === 0) {
    alert("Pilih minimal satu item untuk checkout!");
    return;
  }

  checkoutLoading.value = true;

  try {
    console.log("Cart IDs:", selectedCartIds.value);
    console.log("Payment Method ID:", selectedPaymentMethod.value);

    const transaction = await transactionStore.createTransaction(
      selectedCartIds.value,
      selectedPaymentMethod.value
    );

    if (transaction) {
      alert("Checkout berhasil!");
      cartStore.getCart();
      selectedCartIds.value = [];
      selectedPaymentMethod.value = null;
    } else {
      alert("Checkout gagal: " + (transactionStore.error || "Unknown error"));
    }
  } finally {
    checkoutLoading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <section class="max-w-6xl mx-auto p-6 flex-1">
      <h1 class="text-3xl font-bold mb-6 text-center text-blue-800">
        🛒 Your Cart
      </h1>

      <div v-if="loading" class="text-center py-16 text-gray-500">
        Loading...
      </div>
      <div
        v-else-if="error"
        class="text-center py-16 text-red-500 font-semibold"
      >
        {{ error }}
      </div>
      <div
        v-else-if="carts.length === 0"
        class="text-center py-16 text-gray-400 italic"
      >
        Your cart is empty 😔
      </div>

      <ul v-else class="space-y-6">
        <li
          v-for="cart in carts"
          :key="cart.id"
          class="flex flex-col md:flex-row justify-between items-center bg-white rounded-3xl shadow-lg p-5 hover:shadow-2xl transition transform hover:-translate-y-1"
        >
          <div class="flex items-center gap-5 w-full md:w-auto">
            <input
              type="checkbox"
              v-model="selectedCartIds"
              :value="cart.id"
              class="w-5 h-5"
            />
            <div class="relative">
              <img
                v-if="cart.activity.imageUrls.length"
                :src="cart.activity.imageUrls[0]"
                alt="activity image"
                class="w-32 h-32 md:w-36 md:h-36 object-cover rounded-2xl"
              />
              <span
                class="absolute top-1 right-1 bg-blue-500 text-white text-sm font-semibold px-2 py-1 rounded-full shadow"
              >
                x{{ cart.quantity }}
              </span>
            </div>

            <div class="flex flex-col gap-1 max-w-xs">
              <p class="font-bold text-lg text-gray-800">
                {{ cart.activity.title }}
              </p>
              <p class="text-gray-500 line-clamp-2">
                {{ cart.activity.description }}
              </p>
              <div class="flex justify-between mt-2">
                <p class="text-gray-700 font-semibold">
                  Price: ${{ cart.activity.price }}
                </p>
                <p class="text-green-600 font-bold">
                  Subtotal: ${{ cart.activity.price * cart.quantity }}
                </p>
              </div>
            </div>
          </div>

          <div class="flex gap-2 mt-4 md:mt-0">
            <button
              @click="handleDecrease(cart)"
              class="bg-yellow-400 text-white px-4 py-2 rounded-full hover:bg-yellow-500 transition shadow font-semibold"
            >
              -1
            </button>
            <button
              @click="handleIncrease(cart)"
              class="bg-green-400 text-white px-4 py-2 rounded-full hover:bg-green-500 transition shadow font-semibold"
            >
              +1
            </button>
            <button
              @click="handleDeleteAll(cart)"
              class="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition shadow font-semibold"
            >
              Delete All
            </button>
          </div>
        </li>
      </ul>

      <div v-if="selectedCartIds.length > 0" class="mt-10 text-right">
        <!-- Dropdown Metode Pembayaran -->
        <div class="mb-4 text-left md:text-right">
          <label class="block text-gray-700 font-semibold mb-2"
            >Pilih Metode Pembayaran</label
          >
          <select
            v-model="selectedPaymentMethod"
            class="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-64"
          >
            <option value="" disabled selected>Pilih...</option>
            <option
              v-for="method in paymentMethodStore.paymentMethods"
              :key="method.id"
              :value="method.id"
            >
              {{ method.name }}
            </option>
          </select>
        </div>

        <!-- Total Harga -->
        <p class="text-2xl font-bold text-gray-800 mb-4">
          Total: ${{ totalPrice }}
        </p>

        <!-- Tombol Checkout -->
        <button
          @click="handleCheckout"
          :disabled="
            checkoutLoading ||
            selectedCartIds.length === 0 ||
            !selectedPaymentMethod
          "
          class="bg-gradient-to-r from-green-400 to-blue-500 text-white px-8 py-3 rounded-full hover:scale-105 transition transform shadow-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ checkoutLoading ? "Processing..." : "Checkout" }}
        </button>
      </div>
    </section>
  </div>
</template>
