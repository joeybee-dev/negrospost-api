import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import Register from "../pages/Register.vue";
import Login from "../pages/Login.vue";
import Logout from "../pages/Logout.vue";
import Posts from "../pages/Posts.vue";
import CreatePost from "../pages/CreatePost.vue";
import EditPost from "../pages/EditPost.vue";
import PostView from "../pages/PostView.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/register", name: "Register", component: Register },
  { path: "/login", name: "Login", component: Login },
  { path: "/logout", name: "Logout", component: Logout },
  { path: "/posts", name: "Posts", component: Posts },
  {
    path: "/create-post",
    name: "CreatePost",
    component: CreatePost,
    meta: { requiresAuth: true, nonAdminOnly: true }
  },
  {
    path: "/posts/:id/edit",
    name: "EditPost",
    component: EditPost,
    meta: { requiresAuth: true }
  },
  { path: "/posts/:id", name: "PostView", component: PostView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const isLoggedIn = !!token && !!userId;

  if (to.meta.requiresAuth && !isLoggedIn) {
    return next("/login");
  }

  if (to.meta.nonAdminOnly && isAdmin) {
    return next("/posts");
  }

  next();
});

export default router;