import axios from 'axios';
import { message } from 'antd';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const { status } = error.response;
    if (status === 401) {
      message.error("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại!");
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    } else if (status === 403) {
      message.warning("Bạn không có quyền truy cập tính năng này!");
    } else if (status === 500) {
      message.error("Lỗi hệ thống Backend!");
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
