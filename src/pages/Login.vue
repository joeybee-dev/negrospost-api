<template>
  <div class="login-page d-flex align-items-center justify-content-center">
    <div class="login-card shadow-lg">
      <h2 class="mb-4 text-center fw-bold">Login</h2>

      <form @submit.prevent="loginUser">
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input
            v-model="form.email"
            type="email"
            class="form-control custom-input"
            required
          />
        </div>

        <div class="mb-4">
          <label class="form-label">Password</label>
          <input
            v-model="form.password"
            type="password"
            class="form-control custom-input"
            required
          />
        </div>

        <button class="btn btn-success w-100 py-2">Login</button>
      </form>

      <p v-if="error" class="mt-3 text-danger text-center">{{ error }}</p>

      <div class="text-center mt-4">
        <p class="mb-0 text-muted">
          Don’t have an account?
          <router-link to="/register" class="register-link fw-semibold">
            Register here
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

import api from "../services/api";
import { useUserStore } from "../stores/user";

const router = useRouter();
const userStore = useUserStore();
const notyf = new Notyf();

const form = reactive({
  email: "",
  password: ""
});

const error = ref("");

const loginUser = async () => {
  try {
    error.value = "";

    const res = await api.post("/users/login", form);

    localStorage.setItem("token", res.data.access);
    userStore.setUser(res.data.user);

    notyf.success("Login successful.");
    router.push("/posts");
  } catch (err) {
    error.value = err.response?.data?.error || "Login failed";
    notyf.error(error.value);
  }
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #4a5568, #718096);
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 500px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 18px;
  padding: 32px 28px;
  backdrop-filter: blur(6px);
}

.custom-input {
  height: 46px;
  border-radius: 10px;
}

.custom-input:focus {
  box-shadow: none;
  border-color: #198754;
}

.register-link {
  color: #198754;
  text-decoration: none;
}

.register-link:hover {
  text-decoration: underline;
}
</style>