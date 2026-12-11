import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED'
        ? 'Request timed out. Check if the backend server is running.'
        : 'Unable to connect to CloudPulse API.');
    return Promise.reject(new Error(message));
  }
);

export const fetchResources = async (filters = {}) => {
  const { data } = await apiClient.get('/resources', { params: filters });
  return data;
};

export const createResource = async (payload) => {
  const { data } = await apiClient.post('/resources', payload);
  return data;
};

export const updateResource = async (id, payload) => {
  const { data } = await apiClient.put(`/resources/${id}`, payload);
  return data;
};

export const deleteResource = async (id) => {
  const { data } = await apiClient.delete(`/resources/${id}`);
  return data;
};
