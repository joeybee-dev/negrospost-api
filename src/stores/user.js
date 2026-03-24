import { ref } from "vue";
import { defineStore } from "pinia";

export const useUserStore = defineStore("user", () => {
  const user = ref({
    id: localStorage.getItem("userId") || null,
    username: localStorage.getItem("username") || null,
    email: localStorage.getItem("email") || null,
    isAdmin: localStorage.getItem("isAdmin") === "true"
  });

  function setUser(userData) {
    user.value = {
      id: userData._id || userData.id || null,
      username: userData.username || null,
      email: userData.email || null,
      isAdmin: userData.isAdmin ?? false
    };

    localStorage.setItem("userId", user.value.id || "");
    localStorage.setItem("username", user.value.username || "");
    localStorage.setItem("email", user.value.email || "");
    localStorage.setItem("isAdmin", String(user.value.isAdmin));
  }

  function unsetUser() {
    user.value = {
      id: null,
      username: null,
      email: null,
      isAdmin: false
    };

    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    localStorage.removeItem("isAdmin");
  }

  return { user, setUser, unsetUser };
});