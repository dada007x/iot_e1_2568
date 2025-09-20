import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../pages/dashboard.vue';
import Medicines from '../pages/Medicines.vue';
import Alarms from '../pages/Alarms.vue';
import History from '../pages/History.vue';

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', component: Dashboard },
  { path: '/medicines', component: Medicines },
  { path: '/alarms', component: Alarms },
  { path: '/history', component: History },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
