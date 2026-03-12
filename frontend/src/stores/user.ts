import { defineStore } from "pinia";
import { ref } from "vue";
import { login, getMe } from "@/api/auth";

export const useUserStore = defineStore("user", () => {
  const token = ref(localStorage.getItem("token") || "");
  const userInfo = ref<any>(null);

  async function loginByUsername(username: string, password: string) {
    const res = await login(username, password);
    token.value = res.data.access_token;
    localStorage.setItem("token", token.value);
    await fetchUserInfo();
  }

  async function fetchUserInfo() {
    const res = await getMe();
    userInfo.value = res.data;
  }

  function logout() {
    token.value = "";
    userInfo.value = null;
    localStorage.removeItem("token");
  }

  return { token, userInfo, loginByUsername, fetchUserInfo, logout };
});