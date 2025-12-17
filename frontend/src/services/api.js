import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Dashboard API
export const dashboardAPI = {
    getStats: () => api.get('/dashboard/stats'),
    getProductionStatus: () => api.get('/dashboard/production-status'),
    getMaterialConsumption: () => api.get('/dashboard/material-consumption'),
};

// Productions API
export const productionsAPI = {
    getAll: (params) => api.get('/productions', { params }),
    getOne: (id) => api.get(`/productions/${id}`),
    create: (data) => api.post('/productions', data),
    update: (id, data) => api.put(`/productions/${id}`, data),
    delete: (id) => api.delete(`/productions/${id}`),
};

// Materials API
export const materialsAPI = {
    getAll: () => api.get('/materials'),
    getLowStock: () => api.get('/materials/low-stock'),
};

// Reports API
export const reportsAPI = {
    daily: (params) => api.get('/reports/daily', { params }),
    weekly: (params) => api.get('/reports/weekly', { params }),
    consumption: (params) => api.get('/reports/consumption', { params }),
};

export default api;
