import api from './api';

export const adminService = {
  // Auth
  login: (credentials) => api.post('/admin/auth/login', credentials).then((r) => r.data),
  logout: () => api.post('/admin/auth/logout').then((r) => r.data),
  me: () => api.get('/admin/auth/me').then((r) => r.data),
  updatePassword: (payload) => api.put('/admin/auth/password', payload).then((r) => r.data),

  // Dashboard
  getStats: () => api.get('/admin/dashboard/stats').then((r) => r.data.data),

  // Products
  getProducts: (params) => api.get('/admin/products', { params }).then((r) => r.data),
  createProduct: (data) => api.post('/admin/products', data).then((r) => r.data.data),
  updateProduct: (id, data) => api.put(`/admin/products/${id}`, data).then((r) => r.data.data),
  deleteProduct: (id) => api.delete(`/admin/products/${id}`).then((r) => r.data),

  // Categories
  getCategories: () => api.get('/admin/categories').then((r) => r.data.data),
  createCategory: (data) => api.post('/admin/categories', data).then((r) => r.data.data),
  updateCategory: (id, data) => api.put(`/admin/categories/${id}`, data).then((r) => r.data.data),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`).then((r) => r.data),

  // Enquiries & Callbacks & Contact
  getEnquiries: (params) => api.get('/admin/enquiries', { params }).then((r) => r.data.data),
  updateEnquiry: (id, data) => api.put(`/admin/enquiries/${id}`, data).then((r) => r.data.data),

  getCallbacks: (params) => api.get('/admin/callbacks', { params }).then((r) => r.data.data),
  updateCallback: (id, data) => api.put(`/admin/callbacks/${id}`, data).then((r) => r.data.data),

  getContactEnquiries: (params) =>
    api.get('/admin/contact-enquiries', { params }).then((r) => r.data.data),
  updateContactEnquiry: (id, data) =>
    api.put(`/admin/contact-enquiries/${id}`, data).then((r) => r.data.data),

  // Centralized Settings
  getSettings: () => api.get('/admin/settings').then((r) => r.data.data),
  updateSettings: (data) => api.put('/admin/settings', data).then((r) => r.data),

  // Cloudinary Upload
  uploadImage: (file, folder = 'bluecorn/products', onUploadProgress) => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', folder);
    return api
      .post('/admin/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data.data);
  },
  deleteImage: (publicId) =>
    api.delete('/admin/upload', { data: { publicId } }).then((r) => r.data),
};
