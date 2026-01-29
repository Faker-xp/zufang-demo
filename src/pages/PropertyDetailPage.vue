<template>
  <div class="property-detail-page">
    <!-- 图片轮播 -->
    <section class="image-carousel">
      <div class="carousel-container">
        <div
          class="carousel-slider"
          :style="{ transform: `translateX(-${currentImageIndex * 100}%)` }"
        >
          <div
            v-for="(image, index) in property.images"
            :key="index"
            class="carousel-slide"
          >
            <div class="image-container" :style="{ backgroundColor: getImageFallbackColor(index) }">
              <img
                :src="image"
                :alt="`${property.title} - Image ${index + 1}`"
                @error="handleImageError($event)"
              />
            </div>
          </div>
        </div>
        <div class="carousel-controls">
          <button
            class="control-btn prev"
            @click="prevImage"
            :disabled="currentImageIndex === 0"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button
            class="control-btn next"
            @click="nextImage"
            :disabled="currentImageIndex === property.images.length - 1"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
        <div class="carousel-indicators">
          <span
            v-for="(_, index) in property.images"
            :key="index"
            class="indicator"
            :class="{ active: index === currentImageIndex }"
            @click="currentImageIndex = index"
          ></span>
        </div>
      </div>
    </section>

    <!-- 房源信息 -->
    <section class="property-info-section">
      <div class="container">
        <div class="info-grid">
          <!-- 左侧信息 -->
          <div class="info-left">
            <div class="property-header">
              <h1 class="property-title">{{ property.title }}</h1>
              <div class="property-location">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {{ property.location }}
              </div>
              <div class="property-rating">
                <span class="rating">{{ property.rating }}</span>
                <span class="rating-count">({{ property.reviewCount }} {{ t.property.reviews }})</span>
                <span class="superhost" v-if="property.isSuperhost">Superhost</span>
              </div>
            </div>

            <div class="property-details">
              <div class="detail-row">
                <div class="detail-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                  <span>{{ property.bedrooms }} {{ t.property.bedrooms }}</span>
                </div>
                <div class="detail-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M7 14h10"></path>
                    <rect x="7" y="7" width="10" height="7" rx="1"></rect>
                    <path d="M7 7V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3"></path>
                  </svg>
                  <span>{{ property.bathrooms }} {{ t.property.bathrooms }}</span>
                </div>
                <div class="detail-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                  <span>{{ property.guests }} {{ t.property.guests }}</span>
                </div>
              </div>
            </div>

            <div class="property-description">
              <h2>{{ t.detail.about }}</h2>
              <p>{{ property.description }}</p>
            </div>

            <div class="property-amenities">
              <h2>{{ t.detail.amenities }}</h2>
              <div class="amenities-grid">
                <div
                  v-for="(amenity, index) in property.amenities"
                  :key="index"
                  class="amenity-item"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>{{ amenity }}</span>
                </div>
              </div>
            </div>

            <div class="property-rules">
              <h2>{{ t.detail.rules }}</h2>
              <ul class="rules-list">
                <li v-for="(rule, index) in property.houseRules" :key="index">
                  {{ rule }}
                </li>
              </ul>
            </div>

            <div class="property-reviews">
              <h2>{{ t.detail.reviews }} ({{ property.reviewCount }})</h2>
              <div class="reviews-list">
                <div
                  v-for="(review, index) in property.reviews"
                  :key="index"
                  class="review-item"
                >
                  <div class="review-header">
                    <div class="reviewer-info">
                      <div class="reviewer-avatar">
                        <img :src="review.reviewerAvatar" :alt="review.reviewerName" />
                      </div>
                      <div class="reviewer-details">
                        <h4>{{ review.reviewerName }}</h4>
                        <p class="review-date">{{ review.date }}</p>
                      </div>
                    </div>
                    <div class="review-rating">{{ review.rating }}</div>
                  </div>
                  <div class="review-content">
                    <p>{{ review.comment }}</p>
                  </div>
                </div>
              </div>
              <button class="show-all-reviews">{{ t.buttons.showAllReviews }}</button>
            </div>
          </div>

          <!-- 右侧预订 -->
          <div class="info-right">
            <div class="booking-card">
              <div class="booking-header">
                <div class="price-info">
                  <span class="price">${{ property.pricePerNight }}</span>
                  <span class="price-unit">/ {{ t.property.night }}</span>
                </div>
                <div class="rating-info">
                  <span class="rating">{{ property.rating }}</span>
                  <span class="rating-count">({{ property.reviewCount }} {{ t.property.reviews }})</span>
                </div>
              </div>

              <div class="booking-form">
                <div class="form-group">
                  <label for="checkin">{{ t.detail.checkIn }}</label>
                  <input
                    type="date"
                    id="checkin"
                    v-model="bookingParams.checkin"
                    :placeholder="t.detail.checkIn"
                  />
                </div>
                <div class="form-group">
                  <label for="checkout">{{ t.detail.checkOut }}</label>
                  <input
                    type="date"
                    id="checkout"
                    v-model="bookingParams.checkout"
                    :placeholder="t.detail.checkOut"
                  />
                </div>
                <div class="form-group">
                  <label for="guests">{{ t.property.guests }}</label>
                  <input
                    type="number"
                    id="guests"
                    v-model="bookingParams.guests"
                    :placeholder="t.property.guests"
                    min="1"
                    :max="property.guests"
                  />
                </div>
                <button
                  class="book-btn"
                  @click="bookProperty"
                  :disabled="!isBookingValid"
                >
                  {{ t.buttons.bookNow }}
                </button>
              </div>

              <div class="booking-details">
                <div class="detail-item">
                  <span>{{ t.detail.cleaningFee }}</span>
                  <span>${{ property.cleaningFee }}</span>
                </div>
                <div class="detail-item">
                  <span>{{ t.detail.serviceFee }}</span>
                  <span>${{ property.serviceFee }}</span>
                </div>
                <div class="detail-item total">
                  <span>{{ t.detail.total }}</span>
                  <span>${{ totalPrice }}</span>
                </div>
              </div>

              <div class="host-info">
                <h3>{{ t.detail.hostedBy }} {{ property.hostName }}</h3>
                <div class="host-details">
                  <div class="host-avatar">
                    <img :src="property.hostAvatar" :alt="property.hostName" />
                  </div>
                  <div class="host-bio">
                    <p>{{ property.hostBio }}</p>
                  </div>
                </div>
                <button class="contact-host">{{ t.buttons.contactHost }}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { useAuthStore } from '@/stores/authStore';
import { useLangStore } from '@/stores/langStore';
import type { Property } from '@/types/property';

const route = useRoute();
const router = useRouter();

const authStore = useAuthStore();
const langStore = useLangStore();
const { t } = langStore;

// 图片轮播
const currentImageIndex = ref(0);

// 预订参数
const bookingParams = ref({
  checkin: '',
  checkout: '',
  guests: 1
});

// 模拟房源数据
const property = ref<Property>({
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
});

// 计算总价格
const totalPrice = computed(() => {
  const nights = 3; // 模拟3晚
  return property.value.pricePerNight * nights + property.value.cleaningFee + property.value.serviceFee;
});

// 生成图片 fallback 背景色
const getImageFallbackColor = (index: number): string => {
  // 根据索引生成不同的背景色
  const colors = ['#FFD166', '#06D6A0', '#118AB2', '#073B4C', '#EF476F', '#FF9F1C', '#1B9AAA', '#E76F51'];
  const colorIndex = index % colors.length;
  const validIndex = Math.max(0, Math.min(colorIndex, colors.length - 1));
  return colors[validIndex] as string;
};

// 处理图片加载错误
const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.style.display = 'none';
};

// 检查预订是否有效
const isBookingValid = computed(() => {
  return (
    bookingParams.value.checkin &&
    bookingParams.value.checkout &&
    bookingParams.value.guests > 0
  );
});

// 图片轮播控制
const nextImage = () => {
  if (currentImageIndex.value < property.value.images.length - 1) {
    currentImageIndex.value++;
  }
};

const prevImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--;
  }
};

// 预订房源
const bookProperty = async () => {
  if (!authStore.isAuthenticated) {
    router.push({ name: 'SignIn' });
    return;
  }

  try {
    // 这里应该调用预订服务
    console.log('Booking property:', property.value.id, bookingParams.value);
    alert('Booking request submitted!');
  } catch (error) {
    console.error('Error booking property:', error);
    alert('Failed to book property. Please try again.');
  }
};

// 初始化
onMounted(async () => {
  const id = route.params.id as string;
  try {
    // 这里应该从store获取真实数据
    // await propertyStore.fetchPropertyById(id);
    // property.value = propertyStore.currentProperty;
    console.log('Property ID:', id);
  } catch (error) {
    console.error('Error fetching property:', error);
  }
});
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.property-detail-page {
  .image-carousel {
    position: relative;
    height: 60vh;
    overflow: hidden;

    .carousel-container {
      position: relative;
      height: 100%;
    }

    .carousel-slider {
      display: flex;
      height: 100%;
      transition: transform 0.5s ease;

      .carousel-slide {
        flex: 0 0 100%;
        height: 100%;

        .image-container {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
      }
    }

    .carousel-controls {
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      transform: translateY(-50%);
      display: flex;
      justify-content: space-between;
      padding: 0 2rem;

      .control-btn {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: white;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        transition: all 0.2s;

        &:hover {
          transform: scale(1.1);
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }

    .carousel-indicators {
      position: absolute;
      bottom: 2rem;
      left: 0;
      right: 0;
      display: flex;
      justify-content: center;
      gap: 0.5rem;

      .indicator {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        cursor: pointer;
        transition: all 0.2s;

        &.active {
          background: white;
          width: 24px;
          border-radius: 4px;
        }
      }
    }
  }

  .property-info-section {
    padding: 4rem 0;

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 4rem;

      @media (max-width: 1024px) {
        grid-template-columns: 1fr;
      }
    }

    .info-left {
      .property-header {
        margin-bottom: 3rem;

        .property-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--text-color);
        }

        .property-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          color: var(--text-color-secondary);
          margin-bottom: 1rem;
        }

        .property-rating {
          display: flex;
          align-items: center;
          gap: 1rem;

          .rating {
            font-size: 1rem;
            font-weight: 600;
            color: var(--text-color);
          }

          .rating-count {
            font-size: 0.875rem;
            color: var(--text-color-secondary);
          }

          .superhost {
            font-size: 0.75rem;
            font-weight: 600;
            color: var(--primary-color);
            border: 1px solid var(--primary-color);
            border-radius: 4px;
            padding: 0.25rem 0.75rem;
          }
        }
      }

      .property-details {
        margin-bottom: 3rem;

        .detail-row {
          display: flex;
          gap: 2rem;

          .detail-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            color: var(--text-color-secondary);
          }
        }
      }

      .property-description {
        margin-bottom: 3rem;

        h2 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--text-color);
        }

        p {
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text-color-secondary);
        }
      }

      .property-amenities {
        margin-bottom: 3rem;

        h2 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--text-color);
        }

        .amenities-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;

          .amenity-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            color: var(--text-color-secondary);
          }
        }
      }

      .property-rules {
        margin-bottom: 3rem;

        h2 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--text-color);
        }

        .rules-list {
          list-style: none;

          li {
            font-size: 0.875rem;
            line-height: 1.6;
            color: var(--text-color-secondary);
            margin-bottom: 0.5rem;
          }
        }
      }

      .property-reviews {
        margin-bottom: 3rem;

        h2 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 2rem;
          color: var(--text-color);
        }

        .reviews-list {
          .review-item {
            margin-bottom: 2rem;

            .review-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 1rem;

              .reviewer-info {
                display: flex;
                align-items: center;
                gap: 1rem;

                .reviewer-avatar {
                  width: 40px;
                  height: 40px;
                  border-radius: 50%;
                  overflow: hidden;

                  img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                  }
                }

                .reviewer-details {
                  h4 {
                    font-size: 1rem;
                    font-weight: 600;
                    color: var(--text-color);
                    margin-bottom: 0.25rem;
                  }

                  .review-date {
                    font-size: 0.75rem;
                    color: var(--text-color-secondary);
                  }
                }
              }

              .review-rating {
                font-size: 0.875rem;
                font-weight: 600;
                color: var(--text-color);
              }
            }

            .review-content {
              p {
                font-size: 0.875rem;
                line-height: 1.6;
                color: var(--text-color-secondary);
              }
            }
          }
        }

        .show-all-reviews {
          padding: 0.75rem 1.5rem;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          background: white;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;

          &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
          }
        }
      }
    }

    .info-right {
      .booking-card {
        position: sticky;
        top: 2rem;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        padding: 2rem;

        .booking-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;

          .price-info {
            .price {
              font-size: 1.5rem;
              font-weight: 600;
              color: var(--text-color);
            }

            .price-unit {
              font-size: 0.875rem;
              color: var(--text-color-secondary);
            }
          }

          .rating-info {
            display: flex;
            align-items: center;
            gap: 0.5rem;

            .rating {
              font-size: 0.875rem;
              font-weight: 600;
              color: var(--text-color);
            }

            .rating-count {
              font-size: 0.875rem;
              color: var(--text-color-secondary);
            }
          }
        }

        .booking-form {
          margin-bottom: 2rem;

          .form-group {
            margin-bottom: 1rem;

            label {
              display: block;
              font-size: 0.875rem;
              font-weight: 600;
              margin-bottom: 0.5rem;
              color: var(--text-color);
            }

            input {
              width: 100%;
              padding: 0.75rem;
              border: 1px solid var(--border-color);
              border-radius: 8px;
              font-size: 1rem;

              &:focus {
                outline: none;
                border-color: var(--primary-color);
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
              }
            }
          }

          .book-btn {
            width: 100%;
            padding: 0.75rem;
            background: var(--primary-color);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s;

            &:hover:not(:disabled) {
              background: var(--primary-color-dark);
            }

            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }

        .booking-details {
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: var(--background-light);
          border-radius: 8px;

          .detail-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.75rem;
            font-size: 0.875rem;

            &.total {
              font-weight: 600;
              margin-top: 1rem;
              padding-top: 1rem;
              border-top: 1px solid var(--border-color);
            }
          }
        }

        .host-info {
          margin-top: 2rem;

          h3 {
            font-size: 1.125rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: var(--text-color);
          }

          .host-details {
            display: flex;
            gap: 1rem;
            margin-bottom: 2rem;

            .host-avatar {
              width: 60px;
              height: 60px;
              border-radius: 50%;
              overflow: hidden;

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
            }

            .host-bio {
              flex: 1;

              p {
                font-size: 0.875rem;
                line-height: 1.6;
                color: var(--text-color-secondary);
              }
            }
          }

          .contact-host {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--border-color);
            border-radius: 8px;
            background: white;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s;

            &:hover {
              border-color: var(--primary-color);
              color: var(--primary-color);
            }
          }
        }
      }
    }
  }
}
</style>
