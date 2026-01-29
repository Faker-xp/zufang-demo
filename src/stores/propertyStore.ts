import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Property, PropertySearchParams } from '@/types/property';

// 模拟房源数据
const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Apartment in City Center',
    description: 'Spacious and modern apartment located in the heart of the city. Close to all major attractions, restaurants, and public transportation. Perfect for business travelers or tourists looking to explore the city.',
    location: 'New York, NY, United States',
    pricePerNight: 150,
    cleaningFee: 50,
    serviceFee: 30,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    mainImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20apartment%20living%20room%20city%20view&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20apartment%20living%20room%20city%20view&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20apartment%20bedroom%20comfortable&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20apartment%20kitchen%20fully%20equipped&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20apartment%20bathroom%20clean&image_size=landscape_16_9'
    ],
    amenities: [
      'Wi-Fi',
      'Air conditioning',
      'Heating',
      'Kitchen',
      'Washing machine',
      'Dryer',
      'Iron',
      'Hair dryer',
      'Parking',
      'Elevator',
      'Smoke detector',
      'Carbon monoxide detector'
    ],
    houseRules: [
      'No smoking',
      'No parties or events',
      'Check-in time: 3:00 PM - 10:00 PM',
      'Check-out time: 11:00 AM',
      'Pets allowed with prior approval',
      'Please keep noise levels down after 10:00 PM'
    ],
    rating: 4.8,
    reviewCount: 45,
    reviews: [
      {
        reviewerName: 'John Doe',
        reviewerAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20male%20professional&image_size=square',
        rating: 5,
        comment: 'Great apartment in a perfect location. Clean, modern, and exactly as described. Would definitely stay here again!',
        date: '2024-01-15'
      },
      {
        reviewerName: 'Jane Smith',
        reviewerAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20female%20friendly&image_size=square',
        rating: 4,
        comment: 'Nice apartment, but the check-in process was a bit confusing. Overall, a good stay though.',
        date: '2024-01-10'
      }
    ],
    isSuperhost: true,
    hostName: 'Sarah Johnson',
    hostAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=host%20avatar%20female%20friendly%20professional&image_size=square',
    hostBio: 'I am a professional photographer who loves to travel and meet new people. I have been hosting for 5 years and strive to make every guest feel welcome.',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Cozy Cottage Near Beach',
    description: 'Charming cottage just a short walk from the beach. Surrounded by nature with a private garden and outdoor seating area. Perfect for a relaxing getaway.',
    location: 'Malibu, CA, United States',
    pricePerNight: 220,
    cleaningFee: 60,
    serviceFee: 35,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    mainImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20cottage%20near%20beach%20garden&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20cottage%20near%20beach%20garden&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cottage%20interior%20cozy%20fireplace&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cottage%20bedroom%20beach%20theme&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cottage%20kitchen%20rustic%20charm&image_size=landscape_16_9'
    ],
    amenities: [
      'Wi-Fi',
      'Air conditioning',
      'Heating',
      'Fireplace',
      'Kitchen',
      'Washing machine',
      'Dryer',
      'Iron',
      'Hair dryer',
      'Parking',
      'Garden',
      'Patio'
    ],
    houseRules: [
      'No smoking',
      'No parties or events',
      'Check-in time: 4:00 PM',
      'Check-out time: 10:00 AM',
      'Pets allowed',
      'Please respect the neighbors'
    ],
    rating: 4.9,
    reviewCount: 28,
    reviews: [
      {
        reviewerName: 'Mike Johnson',
        reviewerAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20male%20casual&image_size=square',
        rating: 5,
        comment: 'This cottage is absolutely perfect! The location is great, just a short walk to the beach. The interior is cozy and well-equipped. Will definitely be back!',
        date: '2024-01-20'
      }
    ],
    isSuperhost: true,
    hostName: 'Emily Davis',
    hostAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=host%20avatar%20female%20beach%20lifestyle&image_size=square',
    hostBio: 'I love the beach and nature. I designed this cottage to be a peaceful retreat for guests to enjoy the beauty of Malibu.',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Luxury Penthouse with City Views',
    description: 'Stunning penthouse with panoramic city views. Located in a prestigious building with 24-hour concierge and amenities. Perfect for a luxurious city stay.',
    location: 'Chicago, IL, United States',
    pricePerNight: 350,
    cleaningFee: 80,
    serviceFee: 50,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    mainImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20penthouse%20city%20views%20modern&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20penthouse%20city%20views%20modern&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=penthouse%20living%20room%20spacious%20elegant&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=penthouse%20master%20bedroom%20city%20view&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=penthouse%20kitchen%20luxury%20appliances&image_size=landscape_16_9'
    ],
    amenities: [
      'Wi-Fi',
      'Air conditioning',
      'Heating',
      'Gym',
      'Swimming pool',
      'Kitchen',
      'Washing machine',
      'Dryer',
      'Iron',
      'Hair dryer',
      'Parking',
      'Elevator',
      'Concierge',
      'Security'
    ],
    houseRules: [
      'No smoking',
      'No parties or events without prior approval',
      'Check-in time: 3:00 PM',
      'Check-out time: 12:00 PM',
      'No pets',
      'Please respect building rules'
    ],
    rating: 4.7,
    reviewCount: 32,
    reviews: [
      {
        reviewerName: 'Sarah Chen',
        reviewerAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20female%20elegant&image_size=square',
        rating: 5,
        comment: 'Absolutely stunning penthouse with incredible views. The building amenities are top-notch and the location is perfect. Will definitely stay here again for business trips.',
        date: '2024-01-18'
      }
    ],
    isSuperhost: false,
    hostName: 'David Wilson',
    hostAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=host%20avatar%20male%20professional%20business&image_size=square',
    hostBio: 'Real estate developer with a passion for luxury properties. I take pride in providing exceptional accommodations for my guests.',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Mountain Cabin with Hot Tub',
    description: 'Secluded cabin in the mountains with a private hot tub and stunning views. Perfect for a romantic getaway or a peaceful retreat in nature.',
    location: 'Aspen, CO, United States',
    pricePerNight: 180,
    cleaningFee: 55,
    serviceFee: 30,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    mainImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mountain%20cabin%20with%20hot%20tub%20view&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mountain%20cabin%20with%20hot%20tub%20view&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cabin%20interior%20wooden%20cozy&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cabin%20bedroom%20mountain%20theme&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cabin%20kitchen%20rustic%20wooden&image_size=landscape_16_9'
    ],
    amenities: [
      'Wi-Fi',
      'Air conditioning',
      'Heating',
      'Fireplace',
      'Hot tub',
      'Kitchen',
      'Washing machine',
      'Dryer',
      'Iron',
      'Hair dryer',
      'Parking',
      'Deck',
      'Grill'
    ],
    houseRules: [
      'No smoking',
      'No parties or events',
      'Check-in time: 4:00 PM',
      'Check-out time: 11:00 AM',
      'Pets allowed with prior approval',
      'Please respect wildlife and nature'
    ],
    rating: 4.9,
    reviewCount: 25,
    reviews: [
      {
        reviewerName: 'James Rodriguez',
        reviewerAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20male%20outdoor%20adventurer&image_size=square',
        rating: 5,
        comment: 'This cabin is a dream! The hot tub with mountain views is incredible, and the interior is cozy and well-equipped. Perfect for a winter getaway.',
        date: '2024-01-12'
      }
    ],
    isSuperhost: true,
    hostName: 'Lisa Thompson',
    hostAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=host%20avatar%20female%20mountain%20lifestyle&image_size=square',
    hostBio: 'Nature lover and outdoor enthusiast. I built this cabin as a retreat to enjoy the beauty of the mountains.',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const usePropertyStore = defineStore('property', () => {
  // 状态
  const properties = ref<Property[]>(mockProperties);
  const currentProperty = ref<Property | null>(null);
  const similarProperties = ref<Property[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const total = ref(mockProperties.length);
  const page = ref(1);
  const limit = ref(20);
  const searchParams = ref<PropertySearchParams>({
    location: '',
    checkin: '',
    checkout: '',
    guests: 1
  });

  // Getters
  const hasMore = computed(() => (page.value * limit.value) < total.value);

  // Actions
  async function fetchProperties(params?: PropertySearchParams) {
    loading.value = true;
    error.value = null;
    try {
      // 使用模拟数据
      const queryParams = { ...searchParams.value, ...params };

      // 简单的过滤逻辑
      let filteredProperties = [...mockProperties];

      if (queryParams.location) {
        const locationLower = queryParams.location.toLowerCase();
        filteredProperties = filteredProperties.filter(property =>
          property.location.toLowerCase().includes(locationLower)
        );
      }

      if (queryParams.guests) {
        filteredProperties = filteredProperties.filter(property =>
          property.guests >= queryParams.guests!
        );
      }

      properties.value = filteredProperties;
      total.value = filteredProperties.length;
      page.value = 1;
      limit.value = 20;

      return {
        properties: filteredProperties,
        total: filteredProperties.length,
        page: 1,
        limit: 20
      };
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch properties';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function fetchPropertyById(id: string) {
    loading.value = true;
    error.value = null;
    try {
      // 使用模拟数据
      const property = mockProperties.find(p => p.id === id);
      if (!property) {
        throw new Error('Property not found');
      }
      currentProperty.value = property;
      return property;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch property';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function fetchSimilarProperties(propertyId: string) {
    loading.value = true;
    error.value = null;
    try {
      // 使用模拟数据
      // 返回除了当前房源之外的其他房源作为相似房源
      const similar = mockProperties.filter(p => p.id !== propertyId);
      similarProperties.value = similar;
      return similar;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch similar properties';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  function setSearchParams(params: PropertySearchParams) {
    searchParams.value = { ...searchParams.value, ...params };
    page.value = 1; // 重置页码
  }

  async function searchProperties(params: PropertySearchParams) {
    setSearchParams(params);
    return await fetchProperties(params);
  }

  async function loadMore() {
    if (!hasMore.value) return;
    loading.value = true;
    error.value = null;
    try {
      // 模拟加载更多数据
      // 由于我们使用的是模拟数据，这里不需要实际加载更多
      // 只是为了保持方法签名一致
      return {
        properties: [],
        total: total.value,
        page: page.value + 1,
        limit: limit.value
      };
    } catch (err: any) {
      error.value = err.message || 'Failed to load more properties';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function loadMoreProperties() {
    return await loadMore();
  }

  return {
    properties,
    currentProperty,
    similarProperties,
    loading,
    error,
    total,
    page,
    limit,
    searchParams,
    hasMore,
    fetchProperties,
    fetchPropertyById,
    fetchSimilarProperties,
    setSearchParams,
    loadMore,
    searchProperties,
    loadMoreProperties
  };
});
