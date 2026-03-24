<template>
  <div class="edit-post-page d-flex align-items-center justify-content-center">
    <div class="edit-post-card shadow-lg">
      <h2 class="mb-4 text-center fw-bold">Edit Post</h2>

      <form @submit.prevent="updatePost">
        <div class="mb-3">
          <label class="form-label">Title</label>
          <input
            v-model="form.title"
            type="text"
            class="form-control custom-input"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Content</label>
          <textarea
            v-model="form.content"
            class="form-control custom-textarea"
            rows="5"
            required
          ></textarea>
        </div>

        <div class="mb-4">
          <label class="form-label">Information</label>
          <input
            v-model="form.information"
            type="text"
            class="form-control custom-input"
          />
        </div>

        <div class="d-flex gap-2">
          <button class="btn btn-success w-100 py-2" :disabled="loading">
            {{ loading ? "Updating..." : "Update Post" }}
          </button>

          <router-link to="/posts" class="btn btn-outline-secondary w-100 py-2">
            Cancel
          </router-link>
        </div>
      </form>

      <p v-if="error" class="mt-3 text-danger text-center">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";
import api from "../services/api";

const route = useRoute();
const router = useRouter();
const notyf = new Notyf();

const form = reactive({
  title: "",
  content: "",
  information: ""
});

const error = ref("");
const loading = ref(false);

const fetchPost = async () => {
  try {
    const res = await api.get(`/posts/${route.params.id}`);
    const post = res.data.post;

    form.title = post.title || "";
    form.content = post.content || "";
    form.information = post.information || "";
  } catch (err) {
    error.value = err.response?.data?.error || "Failed to load post";
    notyf.error(error.value);
    router.push("/posts");
  }
};

const updatePost = async () => {
  try {
    loading.value = true;
    error.value = "";

    await api.patch(
      `/posts/${route.params.id}`,
      {
        title: form.title,
        content: form.content,
        information: form.information
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    notyf.success("Post updated successfully.");
    router.push("/posts");
  } catch (err) {
    error.value = err.response?.data?.error || "Failed to update post";
    notyf.error(error.value);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchPost);
</script>

<style scoped>
.edit-post-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #4a5568, #718096);
  padding: 20px;
}

.edit-post-card {
  width: 100%;
  max-width: 650px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 18px;
  padding: 32px 28px;
  backdrop-filter: blur(6px);
}

.custom-input {
  height: 46px;
  border-radius: 10px;
}

.custom-textarea {
  border-radius: 10px;
  resize: vertical;
}

.custom-input:focus,
.custom-textarea:focus {
  box-shadow: none;
  border-color: #198754;
}
</style>