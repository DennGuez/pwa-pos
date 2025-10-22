import { createRouter, createWebHistory } from "vue-router";

import authRoutes from "@/modules/auth/routes";

const routes = [...authRoutes];
const isLoggedIn = false; // test

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  // const authStore = useAuthStore()

  if (to.meta.requiresAuth && !isLoggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router;
