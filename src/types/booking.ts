// 预订状态类型
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

// 支付状态类型
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

// 预订类型定义
export interface Booking {
  id: string;
  propertyId: string;
  userId: string;
  checkin: string;
  checkout: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  createdAt: string;
  updatedAt: string;
  cancellationReason?: string;
  specialRequests?: string;
  property?: {
    title: string;
    location: {
      address: string;
    };
    images: string[];
  };
  user?: {
    name: string;
    email: string;
  };
}

// 预订创建数据类型
export interface BookingData {
  propertyId: string;
  checkin: string;
  checkout: string;
  guests: number;
  specialRequests?: string;
}

// 预订取消数据类型
export interface BookingCancelData {
  reason: string;
}

// 预订列表响应类型
export interface BookingListResponse {
  bookings: Booking[];
  total: number;
  page: number;
  limit: number;
}

// 预订详情响应类型
export interface BookingDetailResponse {
  booking: Booking;
}

// 预订创建响应类型
export interface BookingCreateResponse {
  booking: Booking;
  paymentUrl?: string; // 支付链接，用于跳转到支付页面
}