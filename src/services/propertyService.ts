import apiClient from './api';
import type { Property, PropertySearchParams, PropertyListResponse, PropertyDetailResponse, SimilarPropertiesResponse, PropertyAvailabilityResponse } from '@/types/property';

export const propertyService = {
  // 获取房源列表
  async getProperties(params?: PropertySearchParams): Promise<PropertyListResponse> {
    return apiClient.get('/properties', { params });
  },

  // 获取房源详情
  async getPropertyById(id: string): Promise<Property> {
    const response = await apiClient.get<PropertyDetailResponse>(`/properties/${id}`);
    return response.data.property;
  },

  // 获取相似房源
  async getSimilarProperties(propertyId: string): Promise<Property[]> {
    const response = await apiClient.get<SimilarPropertiesResponse>(`/properties/${propertyId}/similar`);
    return response.data.properties;
  },

  // 检查房源可用性
  async checkAvailability(propertyId: string, checkin: string, checkout: string, guests: number): Promise<PropertyAvailabilityResponse> {
    return apiClient.get(`/properties/${propertyId}/availability`, {
      params: { checkin, checkout, guests }
    });
  },

  // 创建房源
  async createProperty(data: Partial<Property>): Promise<{ property: Property }> {
    return apiClient.post('/properties', data);
  },

  // 更新房源
  async updateProperty(id: string, data: Partial<Property>): Promise<{ property: Property }> {
    return apiClient.put(`/properties/${id}`, data);
  },

  // 删除房源
  async deleteProperty(id: string): Promise<{ message: string }> {
    return apiClient.delete(`/properties/${id}`);
  },

  // 上传房源图片
  async uploadImage(propertyId: string, image: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('image', image);
    return apiClient.post(`/properties/${propertyId}/images`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  // 删除房源图片
  async deleteImage(propertyId: string, imageUrl: string): Promise<{ message: string }> {
    return apiClient.delete(`/properties/${propertyId}/images`, {
      data: { url: imageUrl }
    });
  },

  // 获取热门房源
  async getPopularProperties(limit: number = 10): Promise<{ properties: Property[] }> {
    return apiClient.get('/properties/popular', {
      params: { limit }
    });
  },

  // 获取推荐房源
  async getRecommendedProperties(limit: number = 10): Promise<{ properties: Property[] }> {
    return apiClient.get('/properties/recommended', {
      params: { limit }
    });
  },

  // 获取房源统计信息
  async getPropertyStats(propertyId: string): Promise<{
    totalBookings: number;
    totalRevenue: number;
    averageRating: number;
    reviewsCount: number;
  }> {
    return apiClient.get(`/properties/${propertyId}/stats`);
  }
};