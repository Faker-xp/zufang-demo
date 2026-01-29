// 位置信息类型
export interface Location {
  address: string;
  city: string;
  province: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// 房东信息类型
export interface Host {
  id: string;
  name: string;
  avatar?: string;
  isSuperhost: boolean;
  joinedAt: string;
  rating?: number;
}

// 房源类型定义
export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  pricePerNight: number;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  images: string[];
  mainImage: string;
  hostName: string;
  hostAvatar: string;
  hostBio: string;
  isSuperhost: boolean;
  rating: number;
  reviewCount: number;
  reviews: {
    reviewerName: string;
    reviewerAvatar: string;
    rating: number;
    comment: string;
    date: string;
  }[];
  cleaningFee: number;
  serviceFee: number;
  houseRules: string[];
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  updatedAt: string;
  minimumStay?: number;
  maximumStay?: number;
}

// 房源搜索参数类型
export interface PropertySearchParams {
  location?: string;
  checkin?: string;
  checkout?: string;
  guests?: number;
  priceMin?: number;
  priceMax?: number;
  amenities?: string[];
  bedrooms?: number;
  bathrooms?: number;
  page?: number;
  limit?: number;
  sortBy?: 'price' | 'rating' | 'reviews' | 'newest';
  sortOrder?: 'asc' | 'desc';
}

// 房源列表响应类型
export interface PropertyListResponse {
  properties: Property[];
  total: number;
  page: number;
  limit: number;
}

// 房源详情响应类型
export interface PropertyDetailResponse {
  property: Property;
}

// 相似房源响应类型
export interface SimilarPropertiesResponse {
  properties: Property[];
}

// 房源可用性检查响应类型
export interface PropertyAvailabilityResponse {
  available: boolean;
  price?: number;
  message?: string;
}
