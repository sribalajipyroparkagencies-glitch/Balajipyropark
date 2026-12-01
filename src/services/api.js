export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function getAuthHeaders() {
  const token = localStorage.getItem('adminToken');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

// -----------------------------------------------------------------------------
// PRODUCTS
// -----------------------------------------------------------------------------
export async function getProducts() {
  const res = await fetch(`${API_BASE}/api/products`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to fetch products');
  return data.products;
}

export async function createProduct(prodData) {
  const res = await fetch(`${API_BASE}/api/products`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(prodData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to create product');
  return data;
}

export async function updateProduct(id, prodData) {
  const res = await fetch(`${API_BASE}/api/products/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(prodData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to update product');
  return data;
}

export async function deleteProduct(id) {
  const res = await fetch(`${API_BASE}/api/products/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to delete product');
  return data;
}

// -----------------------------------------------------------------------------
// ORDERS
// -----------------------------------------------------------------------------
export async function createOrder(orderData) {
  const res = await fetch(`${API_BASE}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to place order');
  return data;
}

export async function getAdminOrders() {
  const res = await fetch(`${API_BASE}/api/admin/orders`, {
    headers: getAuthHeaders()
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to fetch orders');
  return data.orders;
}

export async function trackOrder(orderId) {
  const res = await fetch(`${API_BASE}/api/orders/track/${encodeURIComponent(orderId)}`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Order not found');
  return data.order;
}

export async function updateOrderStatus(orderId, statusData) {
  const res = await fetch(`${API_BASE}/api/admin/orders/${orderId}/status`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(statusData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to update order status');
  return data;
}

export async function deleteOrder(orderId) {
  const res = await fetch(`${API_BASE}/api/admin/orders/${orderId}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to delete order');
  return data;
}

export async function deleteMultipleOrders(orderIds) {
  const res = await fetch(`${API_BASE}/api/admin/orders/delete-multiple`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ orderIds })
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to delete orders');
  return data;
}

export async function getAdminStats() {
  const res = await fetch(`${API_BASE}/api/admin/stats`, {
    headers: getAuthHeaders()
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to fetch stats');
  return data.stats;
}

// -----------------------------------------------------------------------------
// AUTH
// -----------------------------------------------------------------------------
export async function adminLogin(email, password) {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Invalid credentials');
  localStorage.setItem('adminToken', data.token);
  localStorage.setItem('adminUser', JSON.stringify(data.user));
  return data;
}

export async function getAdminMe() {
  const res = await fetch(`${API_BASE}/api/admin/me`, {
    headers: getAuthHeaders()
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Unauthorized');
  return data.user;
}

export async function changeAdminCredentials(creds) {
  const res = await fetch(`${API_BASE}/api/admin/change-credentials`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(creds)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to update credentials');
  if (data.token) {
    localStorage.setItem('adminToken', data.token);
  }
  return data;
}

export function adminLogout() {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
}

// -----------------------------------------------------------------------------
// BLOGS
// -----------------------------------------------------------------------------
export async function getBlogs() {
  const res = await fetch(`${API_BASE}/api/blogs`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to fetch blogs');
  return data.blogs;
}

export async function createBlog(blogData) {
  const res = await fetch(`${API_BASE}/api/blogs`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(blogData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to create blog');
  return data;
}

export async function updateBlog(id, blogData) {
  const res = await fetch(`${API_BASE}/api/blogs/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(blogData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to update blog');
  return data;
}

export async function deleteBlog(id) {
  const res = await fetch(`${API_BASE}/api/blogs/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to delete blog');
  return data;
}

// -----------------------------------------------------------------------------
// GALLERY & VIDEOS
// -----------------------------------------------------------------------------
export async function getGallery(type) {
  const url = type ? `${API_BASE}/api/gallery?type=${type}` : `${API_BASE}/api/gallery`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to fetch gallery');
  return data.items;
}

export async function createGalleryItem(itemData) {
  const res = await fetch(`${API_BASE}/api/gallery`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(itemData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to add gallery item');
  return data;
}

export async function updateGalleryItem(id, itemData) {
  const res = await fetch(`${API_BASE}/api/gallery/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(itemData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to update gallery item');
  return data;
}

export async function deleteGalleryItem(id) {
  const res = await fetch(`${API_BASE}/api/gallery/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to delete gallery item');
  return data;
}

// -----------------------------------------------------------------------------
// SETTINGS
// -----------------------------------------------------------------------------
export async function getSettings() {
  const res = await fetch(`${API_BASE}/api/settings`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to fetch settings');
  return data.settings;
}

export async function saveSettings(settingsData) {
  const res = await fetch(`${API_BASE}/api/settings`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(settingsData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to save settings');
  return data;
}

export async function uploadPdf(file) {
  const formData = new FormData();
  formData.append('pdf', file);
  const token = localStorage.getItem('adminToken');
  const res = await fetch(`${API_BASE}/api/upload-pdf`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to upload PDF');
  return `${API_BASE}${data.url}`;
}

// -----------------------------------------------------------------------------
// CONTACT
// -----------------------------------------------------------------------------
export async function submitContact(contactData) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contactData)
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Failed to send message');
  return data;
}
