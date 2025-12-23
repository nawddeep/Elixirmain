import api from './api'

const inquiryService = {
  // Public
  submitInquiry: (data) => api.post('/inquiries/inquiry', data),

  // Admin
  getAllInquiries: (params) => api.get('/admin/inquiries', { params }),
  getInquiryById: (id) => api.get(`/admin/inquiries/${id}`),
  updateInquiry: (id, data) => api.put(`/admin/inquiries/${id}`, data),
  deleteInquiry: (id) => api.delete(`/admin/inquiries/${id}`),
  addNote: (id, text) => api.post(`/admin/inquiries/${id}/notes`, { text }),
  exportCSV: () => api.get('/admin/inquiries/export/csv', { responseType: 'blob' })
}

export default inquiryService