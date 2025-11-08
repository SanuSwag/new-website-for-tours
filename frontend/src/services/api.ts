import axios from 'axios';
import type {
  ApiItemResponse,
  ApiListResponse,
  BlogPost,
  Car,
  Service,
  UploadedFile,
  WaterSport,
  Yacht,
} from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000',
});

let authToken: string | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem('bh_admin_token', token);
  } else {
    delete api.defaults.headers.common.Authorization;
    localStorage.removeItem('bh_admin_token');
  }
}

export function loadStoredToken() {
  const token = localStorage.getItem('bh_admin_token');
  if (token) {
    setAuthToken(token);
  }
  return token;
}

export const authApi = {
  async login(username: string, password: string) {
    const response = await api.post<{ token: string; expiresIn: string }>('/auth/login', {
      username,
      password,
    });
    const { token } = response.data;
    setAuthToken(token);
    return token;
  },
  logout() {
    setAuthToken(null);
  },
  get token() {
    return authToken;
  },
};

export const mediaApi = {
  async upload(files: FileList | File[]) {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) {
      return [];
    }
    const formData = new FormData();
    fileArray.forEach((file) => formData.append('files', file));
    const response = await api.post<{ files: UploadedFile[] }>('/uploads', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.files;
  },
};

export const serviceApi = {
  async list() {
    const response = await api.get<ApiListResponse<Service>>('/services');
    return response.data.data;
  },
  async getBySlug(slug: string) {
    const response = await api.get<ApiItemResponse<Service>>(`/services/${slug}`);
    return response.data.data;
  },
  async create(payload: Partial<Service>) {
    const response = await api.post<ApiItemResponse<Service>>('/services', payload);
    return response.data.data;
  },
  async update(id: string, payload: Partial<Service>) {
    const response = await api.put<ApiItemResponse<Service>>(`/services/${id}`, payload);
    return response.data.data;
  },
  async remove(id: string) {
    await api.delete(`/services/${id}`);
  },
};

export const yachtApi = {
  async list() {
    const response = await api.get<ApiListResponse<Yacht>>('/yachts');
    return response.data.data;
  },
  async getBySlug(slug: string) {
    const response = await api.get<ApiItemResponse<Yacht>>(`/yachts/${slug}`);
    return response.data.data;
  },
  async create(payload: Partial<Yacht>) {
    const response = await api.post<ApiItemResponse<Yacht>>('/yachts', payload);
    return response.data.data;
  },
  async update(id: string, payload: Partial<Yacht>) {
    const response = await api.put<ApiItemResponse<Yacht>>(`/yachts/${id}`, payload);
    return response.data.data;
  },
  async remove(id: string) {
    await api.delete(`/yachts/${id}`);
  },
};

export const carApi = {
  async list() {
    const response = await api.get<ApiListResponse<Car>>('/cars');
    return response.data.data;
  },
  async getBySlug(slug: string) {
    const response = await api.get<ApiItemResponse<Car>>(`/cars/${slug}`);
    return response.data.data;
  },
  async create(payload: Partial<Car>) {
    const response = await api.post<ApiItemResponse<Car>>('/cars', payload);
    return response.data.data;
  },
  async update(id: string, payload: Partial<Car>) {
    const response = await api.put<ApiItemResponse<Car>>(`/cars/${id}`, payload);
    return response.data.data;
  },
  async remove(id: string) {
    await api.delete(`/cars/${id}`);
  },
};

export const blogApi = {
  async list() {
    const response = await api.get<ApiListResponse<BlogPost>>('/blog');
    return response.data.data;
  },
  async getBySlug(slug: string) {
    const response = await api.get<ApiItemResponse<BlogPost>>(`/blog/${slug}`);
    return response.data.data;
  },
  async create(payload: Partial<BlogPost>) {
    const response = await api.post<ApiItemResponse<BlogPost>>('/blog', payload);
    return response.data.data;
  },
  async update(id: string, payload: Partial<BlogPost>) {
    const response = await api.put<ApiItemResponse<BlogPost>>(`/blog/${id}`, payload);
    return response.data.data;
  },
  async remove(id: string) {
    await api.delete(`/blog/${id}`);
  },
};

export const waterSportApi = {
  async list() {
    const response = await api.get<ApiListResponse<WaterSport>>('/watersports');
    return response.data.data;
  },
  async getBySlug(slug: string) {
    const response = await api.get<ApiItemResponse<WaterSport>>(`/watersports/${slug}`);
    return response.data.data;
  },
  async create(payload: Partial<WaterSport>) {
    const response = await api.post<ApiItemResponse<WaterSport>>('/watersports', payload);
    return response.data.data;
  },
  async update(id: string, payload: Partial<WaterSport>) {
    const response = await api.put<ApiItemResponse<WaterSport>>(`/watersports/${id}`, payload);
    return response.data.data;
  },
  async remove(id: string) {
    await api.delete(`/watersports/${id}`);
  },
};

export const contentApi = {
  async get() {
    const response = await api.get<{ data: Record<string, string> }>('/content');
    return response.data.data;
  },
  async update(payload: Record<string, string>) {
    const response = await api.put<{ data: Record<string, string> }>('/content', payload);
    return response.data.data;
  },
};

export default api;

