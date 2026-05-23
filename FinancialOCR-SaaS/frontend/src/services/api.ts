// API service
import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const documentsService = {
  upload: (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  
  list: (skip = 0, limit = 10) =>
    api.get(`/documents?skip=${skip}&limit=${limit}`),
  
  get: (id: string) => api.get(`/documents/${id}`),
  
  delete: (id: string) => api.delete(`/documents/${id}`),
}

export const tablesService = {
  get: (id: string) => api.get(`/tables/${id}`),
  
  getByDocument: (documentId: string) =>
    api.get(`/tables/document/${documentId}`),
  
  correct: (id: string, data: any) =>
    api.post(`/tables/${id}/correct`, data),
  
  validate: (id: string) => api.post(`/tables/${id}/validate`),
  
  updateCell: (tableId: string, row: string, col: string, value: any) =>
    api.put(`/tables/${tableId}/cell/${row}/${col}`, { value }),
}

export const exportsService = {
  export: (extractionId: string, format: string) =>
    api.post('/exports/export', { extraction_id: extractionId, export_format: format }),
  
  download: (exportId: string) =>
    api.get(`/exports/download/${exportId}`),
}

export const adminService = {
  stats: () => api.get('/admin/stats'),
  
  health: () => api.get('/admin/health'),
}

export default api
