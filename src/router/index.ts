import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import MainLayout from "../layouts/MainLayout.vue";
import AuthLayout from "../layouts/AuthLayout.vue";

import Home from "../views/Home.vue";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Destination from "../views/Destination.vue";
import Cart from "../views/Cart.vue";
import DestinationDetails from "../views/DestinationDetails.vue";
// import Transaction from "../views/Transaction.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { requiresAuth: true }, // protected route
  },
  {
    path: "/login",
    name: "Login",
    component: AuthLayout,
    children: [{ path: "", component: Login }],
  },
  {
    path: "/register",
    name: "Register",
    component: AuthLayout,
    children: [{ path: "", component: Register }],
  },
  {
    path: "/destination",
    name: "Destination",
    component: MainLayout,
    meta: { requiresAuth: true }, // protected route
    children: [{ path: "", component: Destination }],
  },
  {
    path: "/cart",
    name: "Cart",
    component: MainLayout,
    meta: { requiresAuth: true }, // protected route
    children: [{ path: "", component: Cart }],
  },
  {
    path: "/destinationdetails/:id",
    name: "DestinationDetails",
    component: MainLayout,
    meta: { requiresAuth: true }, // protected route
    children: [{ path: "", component: DestinationDetails }],
  },
  //  {
  //   path: "/transaction",
  //   name: "Transaction",
  //   component: MainLayout,
  //   meta: { requiresAuth: true }, // protected route
  //   children: [{ path: "", component: Transaction }],
  // },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Protected route logic
router.beforeEach((to, _from, next) => {
  const hasToken = !!localStorage.getItem("auth_token");

  if (to.meta.requiresAuth && !hasToken) {
    // jika route butuh auth tapi token tidak ada
    next({ name: "Login" });
  } else if ((to.name === "Login" || to.name === "Register") && hasToken) {
    // jika sudah login tapi ke login/register
    next({ name: "Home" });
  } else {
    next();
  }
});

export default router;
