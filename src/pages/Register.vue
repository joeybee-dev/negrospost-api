<template>
  <div class="register-page d-flex align-items-center justify-content-center">
    <div class="register-card shadow-lg">
      <h2 class="mb-4 text-center fw-bold">Register</h2>

      <form @submit.prevent="registerUser">
        <div class="mb-3">
          <label class="form-label">Username</label>
          <input
            v-model="form.username"
            type="text"
            class="form-control custom-input"
            required
            minlength="3"
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input
            v-model="form.email"
            type="email"
            class="form-control custom-input"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Password</label>
          <input
            v-model="form.password"
            type="password"
            class="form-control custom-input"
            required
            minlength="6"
          />
        </div>

        <div class="mb-4">
          <label class="form-label">Confirm Password</label>
          <input
            v-model="form.confirmPassword"
            type="password"
            class="form-control custom-input"
            required
          />
        </div>

        <button class="btn btn-success w-100 py-2">Register</button>
      </form>

      <p v-if="success" class="mt-3 text-success text-center">{{ success }}</p>
      <p v-if="error" class="mt-3 text-danger text-center">{{ error }}</p>

      <div class="text-center mt-4">
        <p class="mb-0 text-muted">
          Already have an account?
          <router-link to="/login" class="login-link fw-semibold">
            Login here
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

const router = useRouter();
const notyf = new Notyf();

const form = reactive({
  username: "",
  email: "",
  password: "",
  confirmPassword: ""
});

const error = ref("");
const success = ref("");

const registerUser = async () => {
  try {
    error.value = "";
    success.value = "";

    if (form.username.trim().length < 3) {
      error.value = "Username must be at least 3 characters";
      notyf.error(error.value);
      return;
    }

    if (form.password !== form.confirmPassword) {
      error.value = "Passwords do not match";
      notyf.error(error.value);
      return;
    }

    if (form.password.length < 6) {
      error.value = "Password must be at least 6 characters";
      notyf.error(error.value);
      return;
    }

    await api.post("/users/register", {
      username: form.username,
      email: form.email,
      password: form.password
    });

    success.value = "Registration successful";
    notyf.success(success.value);

    form.username = "";
    form.email = "";
    form.password = "";
    form.confirmPassword = "";

    setTimeout(() => {
      router.push("/login");
    }, 1000);
  } catch (err) {
    error.value = err.response?.data?.error || "Registration failed";
    notyf.error(error.value);
  }
};
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #4a5568, #718096);
  padding: 20px;
}

.register-card {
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

.login-link {
  color: #198754;
  text-decoration: none;
}

.login-link:hover {
  text-decoration: underline;
}
</style>