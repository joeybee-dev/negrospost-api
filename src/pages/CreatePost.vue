<template>
  <div class="container mt-5" style="max-width: 700px;">
    <h2 class="mb-4">Create Post</h2>

    <form @submit.prevent="createPost">
      <div class="mb-3">
        <label class="form-label">Title</label>
        <input v-model="form.title" type="text" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Content</label>
        <textarea v-model="form.content" class="form-control" rows="6" required></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Information</label>
        <input v-model="form.information" type="text" class="form-control" />
      </div>

      <button class="btn btn-primary">Create Post</button>
    </form>

    <p v-if="message" class="mt-3 text-success">{{ message }}</p>
    <p v-if="error" class="mt-3 text-danger">{{ error }}</p>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import api from "../services/api";
import { useRouter } from "vue-router";
import { useUserStore } from "../stores/user";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

const router = useRouter();
const userStore = useUserStore();
const notyf = new Notyf();

const form = reactive({
  title: "",
  content: "",
  information: ""
});

const message = ref("");
const error = ref("");

onMounted(() => {
  if (!userStore.user.id) {
    notyf.error("Please login first.");
    router.replace("/login");
  }
});

const createPost = async () => {
  try {
    message.value = "";
    error.value = "";

    const res = await api.post(
      "/posts/create",
      form,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    message.value = res.data.message;
    notyf.success("Post created successfully.");
    router.push("/posts");
  } catch (err) {
    error.value = err.response?.data?.error || "Failed to create post";
    notyf.error(error.value);
  }
};
</script>