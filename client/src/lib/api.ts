// API Configuration
// Supports both build-time env vars and runtime config via window object
const getRuntimeConfig = () => {
  if (typeof window !== "undefined") {
    // @ts-expect-error - Runtime config injected by config.js
    return window.__API_CONFIG__?.apiUrl;
  }
  return null;
};

const configuredApiUrl =
  getRuntimeConfig() ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8080";
const API_BASE_URL = configuredApiUrl.replace(/\/+$/, "");

export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/api/auth/login`,
    register: `${API_BASE_URL}/api/auth/register`,
    adminRegister: `${API_BASE_URL}/api/auth/admin-register`,
    demo: `${API_BASE_URL}/api/auth/demo`,
    syncFirebase: `${API_BASE_URL}/api/auth/sync-firebase`,
  },
  contact: `${API_BASE_URL}/api/contact`,
  products: {
    base: `${API_BASE_URL}/api/products`,
    admin: `${API_BASE_URL}/api/products/admin`,
    stats: `${API_BASE_URL}/api/products/stats`,
  },
  orders: {
    base: `${API_BASE_URL}/api/orders`,
    myOrders: `${API_BASE_URL}/api/orders/myorders`,
    myStats: `${API_BASE_URL}/api/orders/mystats`,
  },
  adminOrders: {
    base: `${API_BASE_URL}/api/admin/orders`,
    stats: `${API_BASE_URL}/api/admin/orders/stats`,
  },
  adminUsers: {
    base: `${API_BASE_URL}/api/admin/users`,
  },
};

export default API_BASE_URL;
