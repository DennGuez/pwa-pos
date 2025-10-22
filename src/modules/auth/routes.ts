import LoginView from "@/modules/auth/views/LoginView.vue";
import RegisterView from "@/modules/auth/views/RegisterView.vue";

export default [
  {
    path: "/login",
    name: "Login",
    component: LoginView,
    meta: { layout: "AuthLayout", requiresAuth: false },
  },
  {
    path: "/register",
    name: "Register",
    component: RegisterView,
    meta: { layout: "AuthLayout", requiresAuth: false },
  },
];
