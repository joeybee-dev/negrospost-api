<script setup>
import { computed, ref } from "vue";
import { useUserStore } from "../stores/user";

const userStore = useUserStore();
const isLoggedIn = computed(() => !!userStore.user?.id);
const isOpen = ref(false);

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

const closeMenu = () => {
  isOpen.value = false;
};
</script>

<template>
  <nav
    class="navbar navbar-expand-md navbar-dark bg-dark sticky-top"
    id="menu"
  >
    <div class="container">
      <router-link
        to="/"
        class="navbar-brand d-flex align-items-center gap-2"
        @click="closeMenu"
      >
        <img
          src="/makati_logo.png"
          alt="Makati Logo"
          class="navbar-logo"
        />
        <span class="brand-text text-white">Makati Posts</span>
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        @click="toggleMenu"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div
        class="collapse navbar-collapse"
        :class="{ show: isOpen }"
        id="main-nav"
      >
        <ul class="navbar-nav ms-auto text-center text-md-start">
          <li class="nav-item">
            <router-link to="/" class="nav-link" id="hm" @click="closeMenu">
              Home
            </router-link>
          </li>

          <li class="nav-item">
            <router-link to="/posts" class="nav-link" id="prjcts" @click="closeMenu">
              Blogs
            </router-link>
          </li>

          <li class="nav-item" v-if="!isLoggedIn">
            <router-link to="/login" class="nav-link" id="tls" @click="closeMenu">
              Login
            </router-link>
          </li>

          <li class="nav-item" v-else>
            <router-link to="/logout" class="nav-link" id="cntct" @click="closeMenu">
              Logout
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-logo {
  width: 38px;
  height: 38px;
  object-fit: contain;
}

.brand-text {
  font-size: 1rem;
  font-weight: 600;
  white-space: nowrap;
}

@media (max-width: 767.98px) {
  .navbar-logo {
    width: 30px;
    height: 30px;
  }

  .brand-text {
    font-size: 0.9rem;
  }

  #hm,
  #prjcts,
  #tls,
  #cntct {
    margin-left: 0 !important;
  }
}
</style>