import { defineStore } from "pinia";
import { ref } from "vue";
import router from "../router";

export const useAuthStore = defineStore("auth", () => {
  // state
  const token = ref(localStorage.getItem("auth_token") || "");
  const user = ref<any>(null);

  const errorMessage = ref("");
  const showModal = ref(false);

  // login
  const login = async (email: string, password: string) => {
    errorMessage.value = "";
    try {
      const res = await fetch(
        "https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/login",
        {
          method: "POST",
          headers: {
            apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        token.value = data.token;
        user.value = data.data;
        localStorage.setItem("auth_token", data.token);
        showModal.value = true;
      } else {
        errorMessage.value = data.message || "Login gagal, coba lagi.";
      }
    } catch (err) {
      console.error(err);
      errorMessage.value = "Terjadi kesalahan, silakan coba lagi.";
    }
  };

  // register
  const register = async (payload: any) => {
    errorMessage.value = "";

    // validasi password di store juga (opsional)
    if (payload.password !== payload.passwordRepeat) {
      errorMessage.value = "Password dan Repeat Password tidak cocok!";
      return;
    }

    try {
      const res = await fetch(
        "https://travel-journal-api-bootcamp.do.dibimbing.id/api/v1/register",
        {
          method: "POST",
          headers: {
            apiKey: "24405e01-fbc1-45a5-9f5a-be13afcd757c",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (res.ok) {
        showModal.value = true;
      } else {
        errorMessage.value = data.message || "Registrasi gagal, coba lagi.";
      }
    } catch (err) {
      console.error(err);
      errorMessage.value = "Terjadi kesalahan, silakan coba lagi.";
    }
  };

  const logout = () => {
    token.value = ""; // <-- reset reactive state
    localStorage.removeItem("auth_token");
    router.push({ name: "Login" });
  };

  const handleModalOk = (redirectTo: string = "/") => {
    showModal.value = false;
    router.push(redirectTo);
  };

  return {
    token,
    user,
    errorMessage,
    showModal,
    login,
    register,
    logout,
    handleModalOk,
  };
});
