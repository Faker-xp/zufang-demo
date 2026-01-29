import apiClient from './api';
import type { Booking, BookingData, BookingListResponse, BookingDetailResponse, BookingCreateResponse } from '@/types/booking';

export const bookingService = {
  // 创建预订
  async createBooking(data: BookingData): Promise<BookingCreateResponse> {
    return apiClient.post('/bookings', data);
  },

  // 获取用户预订列表
  async getBookings(status?: string, page: number = 1, limit: number = 10): Promise<BookingListResponse> {
    return apiClient.get('/bookings', {
      params: { status, page, limit }
    });
  },

  // 获取预订详情
  async getBookingById(id: string): Promise<Booking> {
    const response = await apiClient.get<BookingDetailResponse>(`/bookings/${id}`);
    return response.data.booking;
  },

  // 取消预订
  async cancelBooking(id: string, reason: string): Promise<Booking> {
    const response = await apiClient.post<BookingDetailResponse>(`/bookings/${id}/cancel`, { reason });
    return response.data.booking;
  },

  // 更新预订状态
  async updateBookingStatus(id: string, status: string): Promise<Booking> {
    const response = await apiClient.put<BookingDetailResponse>(`/bookings/${id}`, { status });
    return response.data.booking;
  },

  // 获取房东预订列表
  async getHostBookings(status?: string, page: number = 1, limit: number = 10): Promise<BookingListResponse> {
    return apiClient.get('/host/bookings', {
      params: { status, page, limit }
    });
  },

  // 接受预订请求
  async acceptBooking(id: string): Promise<Booking> {
    const response = await apiClient.post<BookingDetailResponse>(`/host/bookings/${id}/accept`);
    return response.data.booking;
  },

  // 拒绝预订请求
  async rejectBooking(id: string, reason: string): Promise<Booking> {
    const response = await apiClient.post<BookingDetailResponse>(`/host/bookings/${id}/reject`, { reason });
    return response.data.booking;
  },

  // 处理支付
  async processPayment(bookingId: string, paymentMethod: string): Promise<{ paymentUrl: string }> {
    return apiClient.post(`/bookings/${bookingId}/pay`, { paymentMethod });
  },

  // 验证预订
  async verifyBooking(bookingId: string): Promise<{ valid: boolean }> {
    return apiClient.get(`/bookings/${bookingId}/verify`);
  }
};
