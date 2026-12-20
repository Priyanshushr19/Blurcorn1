import api from './api';

export const publicService = {
  getSettings: () => api.get('/settings/public').then((r) => r.data.data),
  getCategories: () => api.get('/categories').then((r) => r.data.data),
  getProducts: (params) => api.get('/products', { params }).then((r) => r.data),
  getProductBySlug: (slug) => api.get(`/products/${slug}`).then((r) => r.data),
  submitEnquiry: (payload) => api.post('/enquiries', payload).then((r) => r.data),
  submitCallback: (payload) => api.post('/callbacks', payload).then((r) => r.data),
  submitContact: (payload) => api.post('/contact', payload).then((r) => r.data),
};
