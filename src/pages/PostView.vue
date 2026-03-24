<template>
  <div class="container mt-5" v-if="post">
    <div class="card">
      <div class="card-body">
        <div v-if="!isEditing">
          <h2>{{ post.title }}</h2>
          <p class="text-muted">Author: {{ post.author }}</p>
          <p class="text-muted">Created: {{ formatDate(post.createdAt) }}</p>
          <p>{{ post.content }}</p>
          <p><strong>Information:</strong> {{ post.information }}</p>

       <!--    <div v-if="isOwner" class="d-flex gap-2 mt-3">
            <button class="btn btn-warning" @click="startEdit">Edit</button>
            <button class="btn btn-danger" @click="deletePost">Delete</button>
          </div> -->
        </div>

        <form v-else @submit.prevent="updatePost">
          <div class="mb-3">
            <label class="form-label">Title</label>
            <input v-model="editForm.title" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Content</label>
            <textarea v-model="editForm.content" class="form-control" rows="6" required></textarea>
          </div>

          <div class="mb-3">
            <label class="form-label">Information</label>
            <input v-model="editForm.information" type="text" class="form-control" />
          </div>

          <div class="d-flex gap-2">
            <button class="btn btn-success">Save</button>
            <button type="button" class="btn btn-secondary" @click="isEditing = false">Cancel</button>
          </div>
        </form>

        <p v-if="error" class="text-danger mt-3">{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "../services/api";

const route = useRoute();
const router = useRouter();

const post = ref(null);
const error = ref("");
const isEditing = ref(false);

const editForm = ref({
  title: "",
  content: "",
  information: ""
});

const user = JSON.parse(localStorage.getItem("user") || "null");

const isOwner = computed(() => {
  if (!user || !post.value) return false;
  return user._id === post.value.userId;
});

const fetchPost = async () => {
  try {
    const res = await api.get(`/posts/${route.params.id}`);
    post.value = res.data.post;
  } catch (err) {
    error.value = err.response?.data?.error || "Failed to fetch post";
  }
};

const startEdit = () => {
  editForm.value = {
    title: post.value.title,
    content: post.value.content,
    information: post.value.information
  };
  isEditing.value = true;
};

const updatePost = async () => {
  try {
    const res = await api.put(`/posts/update/${route.params.id}`, editForm.value);
    post.value = res.data.post;
    isEditing.value = false;
  } catch (err) {
    error.value = err.response?.data?.error || "Failed to update post";
  }
};

const deletePost = async () => {
  try {
    await api.delete(`/posts/delete/${route.params.id}`);
    router.push("/posts");
  } catch (err) {
    error.value = err.response?.data?.error || "Failed to delete post";
  }
};

const formatDate = (date) => {
  return new Date(date).toLocaleString();
};

onMounted(fetchPost);
</script>