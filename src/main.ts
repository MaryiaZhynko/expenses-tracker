import { createApp } from "vue";
import { createPinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import { i18n } from "./i18n";
import App from "./App.vue";
import "./style.css";

// Import views
import Dashboard from "./views/Dashboard.vue";
import Transactions from "./views/Transactions.vue";
import AddTransaction from "./views/AddTransaction.vue";
import Categories from "./views/Categories.vue";
import Settings from "./views/Settings.vue";

// Router configuration
const routes = [
  { path: "/", name: "Dashboard", component: Dashboard },
  { path: "/transactions", name: "Transactions", component: Transactions },
  { path: "/add", name: "AddTransaction", component: AddTransaction },
  { path: "/categories", name: "Categories", component: Categories },
  { path: "/settings", name: "Settings", component: Settings },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

const pinia = createPinia();
const app = createApp(App);

app.use(pinia);
app.use(router);
app.use(i18n);
app.mount("#app");

