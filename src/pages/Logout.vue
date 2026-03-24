<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/user";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

const router = useRouter();
const userStore = useUserStore();
const notyf = new Notyf();

onMounted(() => {
  userStore.unsetUser();
  notyf.success("Logged out successfully.");
  router.replace("/");
});
</script>