import burgerHot from '../../imports/Layer_0_copy_2_1.png';
import burgerBbq from '../../imports/image_20.png';
import burgerClassic from '../../imports/nurger_2.png';
import burgerSunrise from '../../imports/Rectangle_2.png';

const API_BASE = (import.meta?.env?.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');
const TOKEN_KEY = 'yum_burger_token';
const FALLBACK_MENU = [
  { id: 1, name: 'Hot Chicken Burger', price: 35, image: burgerHot },
  { id: 2, name: 'BBQ Beef Blast', price: 25, image: burgerBbq },
  { id: 3, name: 'The Classic King', price: 18, image: burgerClassic },
  { id: 4, name: 'Sunrise Burger', price: 15, image: burgerSunrise },
];

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const body = isJson ? await response.json() : null;

  if (!response.ok) {
    const message = body?.message || 'Request failed';
    throw new Error(message);
  }

  return body;
}

export const authApi = {
  async register(payload) {
    const data = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (data?.token) setToken(data.token);
    return data;
  },
  async login(payload) {
    const data = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (data?.token) setToken(data.token);
    return data;
  },
  logout() {
    clearToken();
  },
};

export const menuApi = {
  async list() {
    try {
      return await request('/api/menu');
    } catch (err) {
      return { items: FALLBACK_MENU, offline: true };
    }
  },
};

export const orderApi = {
  create(payload) {
    return request('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  myOrders() {
    return request('/api/orders/my');
  },
};
