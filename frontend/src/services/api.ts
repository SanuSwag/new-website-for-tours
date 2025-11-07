import axios from 'axios';
import type { ApiItemResponse, ApiListResponse, BlogPost, Car, Service, Yacht } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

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

export default api;

