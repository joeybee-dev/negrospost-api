<template>
  <div class="container mt-5">
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 class="mb-1">Makati Stories</h2>
        <p v-if="isLoggedIn" class="text-muted mb-0">
          Welcome, {{ username }}!
        </p>
      </div>

      <router-link
        v-if="canCreatePost"
        to="/create-post"
        class="btn btn-primary"
      >
        Create Post
      </router-link>
    </div>

    <div v-if="posts.length">
      <PostCard
        v-for="post in posts"
        :key="post._id"
        :post="post"
        @deleted="handleDeletedPost"
      />
    </div>

    <p v-else>No posts found.</p>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import api from "../services/api";
import PostCard from "../components/PostCard.vue";
import { useUserStore } from "../stores/user";

const posts = ref([]);
const userStore = useUserStore();

const isLoggedIn = computed(() => !!userStore.user.id);
const isAdmin = computed(() => !!userStore.user.isAdmin);
const canCreatePost = computed(() => isLoggedIn.value && !isAdmin.value);
const username = computed(() => userStore.user.username || "User");

const fetchPosts = async () => {
  try {
    const res = await api.get("/posts/all");
    posts.value = res.data.posts;
  } catch (err) {
    console.error(err);
  }
};

const handleDeletedPost = (deletedPostId) => {
  posts.value = posts.value.filter(post => post._id !== deletedPostId);
};

onMounted(fetchPosts);
</script>