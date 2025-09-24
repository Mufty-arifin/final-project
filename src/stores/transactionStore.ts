import { defineStore } from "pinia";
import { ref } from "vue";

export interface Transaction {
  id: string;
  userId: string;
  carts: { id: string; activityId: string; quantity: number }[];
  totalAmount: number;
  paymentProofUrl?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const useTransactionStore = defineStore("transaction", () => {
  const transactions = ref<Transaction[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // 1️⃣ Create Transaction
  const createTransaction = async (
    cartIds: string[],
    paymentMethodId: string
  ) => {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(
        "https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/create-transaction",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
            Authorization: "Bearer " + localStorage.getItem("auth_token"),
          },
          body: JSON.stringify({ cartIds, paymentMethodId }),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        console.error("Create Transaction API error:", data);
        throw new Error(data.message || "Failed to create transaction");
      }

      transactions.value.push(data.data);
      return data.data;
    } catch (err: any) {
      error.value = err.message;
      return null;
    } finally {
      loading.value = false;
    }
  };

  // 2️⃣ Upload Payment Proof
  //   const uploadPaymentProof = async (transactionId: string, file: File) => {
  //     loading.value = true;
  //     error.value = null;
  //     try {
  //       const formData = new FormData();
  //       formData.append("paymentProof", file);

  //       const res = await fetch(
  //         `https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/update-transaction-proof-payment/${transactionId}`,
  //         {
  //           method: "PUT",
  //           headers: {
  //             apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
  //             Authorization: "Bearer " + localStorage.getItem("auth_token"),
  //           },
  //           body: formData,
  //         }
  //       );

  //       const data = await res.json();
  //       if (!res.ok) {
  //         console.error("Upload Payment Proof API error:", data);
  //         throw new Error(data.message || "Failed to upload payment proof");
  //       }

  //       const index = transactions.value.findIndex((t) => t.id === transactionId);
  //       if (index !== -1 && data.data?.paymentProofUrl) {
  //         transactions.value[index].paymentProofUrl = data.data.paymentProofUrl;
  //       }

  //       return data.data;
  //     } catch (err: any) {
  //       error.value = err.message;
  //       return null;
  //     } finally {
  //       loading.value = false;
  //     }
  //   };

  // 3️⃣ Fetch Transaction List (user)
  const fetchMyTransactions = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(
        "https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/my-transactions",
        {
          headers: {
            "Content-Type": "application/json",
            apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
            Authorization: "Bearer " + localStorage.getItem("auth_token"),
          },
        }
      );
      const data = await res.json();
      if (!res.ok) {
        console.error("Fetch My Transactions API error:", data);
        throw new Error(data.message || "Failed to fetch transactions");
      }
      transactions.value = data.data;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  return {
    transactions,
    loading,
    error,
    createTransaction,
    // uploadPaymentProof,
    fetchMyTransactions,
  };
});
