<template>
  <div class="card mb-3 shadow-sm post-card">
    <div class="card-body">
      <h4 class="mb-2">{{ post.title }}</h4>
      <p class="text-muted mb-1">Author: {{ post.author }}</p>
      <p class="text-muted">Created: {{ formatDate(post.createdAt) }}</p>
      <p>{{ post.content }}</p>
      <p><strong>Information:</strong> {{ post.information }}</p>

      <div class="d-flex flex-wrap gap-2 mt-3">
        <router-link :to="`/posts/${post._id}`" class="btn btn-outline-primary btn-sm">
          Read More
        </router-link>

        <router-link
          v-if="canUpdate"
          :to="`/posts/${post._id}/edit`"
          class="btn btn-outline-success btn-sm"
        >
          Update
        </router-link>

        <button
          v-if="canDelete"
          @click="deletePost"
          class="btn btn-outline-danger btn-sm"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";
import api from "../services/api";
import { useUserStore } from "../stores/user";

const props = defineProps({
  post: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(["deleted"]);

const userStore = useUserStore();
const notyf = new Notyf();

const currentUserId = computed(() => userStore.user.id);
const isLoggedIn = computed(() => !!currentUserId.value);
const isAdmin = computed(() => !!userStore.user.isAdmin);

// change post.userId if your post owner field is authorId or ownerId
const isOwner = computed(() => {
  return isLoggedIn.value && String(props.post.userId) === String(currentUserId.value);
});

const canUpdate = computed(() => isOwner.value);
const canDelete = computed(() => isOwner.value || isAdmin.value);

const formatDate = (date) => {
  return new Date(date).toLocaleString();
};

const deletePost = async () => {
  try {
    await api.delete(`/posts/${props.post._id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });

    notyf.success("Post deleted successfully.");
    emit("deleted", props.post._id);
  } catch (err) {
    notyf.error(err.response?.data?.error || "Failed to delete post.");
  }
};
</script>

<style scoped>
.post-card {
  border-radius: 12px;
}
</style>