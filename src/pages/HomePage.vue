<template>
  <div class="home-page">
    <!-- 搜索栏 -->
    <section class="search-section">
      <div class="container">
        <h1>{{ langStore.t.search.title }}</h1>
        <p>{{ langStore.t.search.subtitle }}</p>
        <div class="search-form">
          <div class="form-group">
            <label for="location">{{ langStore.t.search.location }}</label>
            <input
              type="text"
              id="location"
              v-model="searchParams.location"
              :placeholder="langStore.t.search.where"
            />
          </div>
          <div class="form-group">
            <label for="dates">{{ langStore.t.search.dates }}</label>
            <div class="date-inputs">
              <input
                type="date"
                id="checkin"
                v-model="searchParams.checkin"
                :placeholder="langStore.t.detail.checkIn"
              />
              <input
                type="date"
                id="checkout"
                v-model="searchParams.checkout"
                :placeholder="langStore.t.detail.checkOut"
              />
            </div>
          </div>
          <div class="form-group">
            <label for="guests">{{ langStore.t.search.guests }}</label>
            <input
              type="number"
              id="guests"
              v-model="searchParams.guests"
              :placeholder="langStore.t.search.guests"
              min="1"
            />
          </div>
          <button class="search-btn" @click="searchProperties">{{ langStore.t.search.search }}</button>
        </div>
      </div>
    </section>

    <!-- 筛选器 -->
    <section class="filters-section">
      <div class="container">
        <div class="filter-tabs">
          <button
            v-for="filter in ['all', 'homes', 'apartments', 'cabins', 'villas', 'hotels']"
            :key="filter"
            :class="['filter-tab', { active: selectedFilter === filter }]"
            @click="selectedFilter = filter"
          >
            {{ langStore.t.filters[filter as keyof typeof langStore.t.filters] }}
          </button>
        </div>
      </div>
    </section>

    <!-- 房源列表 -->
    <section class="properties-section">
      <div class="container">
        <div class="properties-grid">
          <div
            v-for="property in propertyStore.properties"
            :key="property.id"
            class="property-card"
            @click="navigateToProperty(property.id)"
          >
            <div class="property-image">
              <div class="image-container" :style="{ backgroundColor: getImageFallbackColor(property.id) }">
                <img
                  :src="property.mainImage"
                  :alt="property.title"
                  @error="handleImageError($event)"
                />
              </div>
              <div class="property-favorite">
                <button class="favorite-btn" @click.stop="toggleFavorite(property.id)">
                  <svg width="24" height="24" viewBox="0 0 24 24" :fill="favorites.includes(property.id) ? '#FF385C' : 'none'" :stroke="favorites.includes(property.id) ? '#FF385C' : 'currentColor'" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div class="property-info">
              <div class="property-location">
                {{ property.location }}
              </div>
              <h3 class="property-title">{{ property.title }}</h3>
              <div class="property-details">
                {{ property.bedrooms }} {{ langStore.t.property.bedrooms }} • {{ property.bathrooms }} {{ langStore.t.property.bathrooms }} • {{ property.guests }} {{ langStore.t.property.guests }}
              </div>
              <div class="property-amenities">
                <span
                  v-for="(amenity, index) in property.amenities.slice(0, 3)"
                  :key="index"
                  class="amenity-tag"
                >
                  {{ amenity }}
                </span>
                <span v-if="property.amenities.length > 3" class="amenity-tag">+{{ property.amenities.length - 3 }} {{ langStore.t.property.more }}</span>
              </div>
              <div class="property-price">
                <span class="price">${{ property.pricePerNight }}</span>
                <span class="price-unit">/ {{ langStore.t.property.night }}</span>
              </div>
              <div class="property-rating">
                <span class="rating">{{ property.rating }}</span>
                <span class="rating-count">({{ property.reviewCount }} {{ langStore.t.property.reviews }})</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 加载更多 -->
        <div class="load-more">
          <button class="load-more-btn" @click="loadMoreProperties">{{ langStore.t.buttons.loadMore }}</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { usePropertyStore } from '@/stores/propertyStore';
import { useLangStore } from '@/stores/langStore';

const router = useRouter();
const propertyStore = usePropertyStore();
const langStore = useLangStore();

// 收藏列表
const favorites = ref<string[]>([]);

// 搜索参数
const searchParams = ref({
  location: '',
  checkin: '',
  checkout: '',
  guests: 1
});

const selectedFilter = ref('all');

// 导航到房源详情
const navigateToProperty = (id: string) => {
  router.push({ name: 'PropertyDetail', params: { id } });
};

// 搜索房源
const searchProperties = async () => {
  try {
    await propertyStore.searchProperties(searchParams.value);
  } catch (error) {
    console.error('Error searching properties:', error);
  }
};

// 加载更多房源
const loadMoreProperties = async () => {
  try {
    await propertyStore.loadMoreProperties();
  } catch (error) {
    console.error('Error loading more properties:', error);
  }
};

// 生成图片 fallback 背景色
const getImageFallbackColor = (id: string): string => {
  // 根据房源 ID 生成不同的背景色
  const colors = ['#FFD166', '#06D6A0', '#118AB2', '#073B4C', '#EF476F', '#FF9F1C', '#1B9AAA', '#E76F51'];
  const index = parseInt(id) % colors.length;
  const validIndex = Math.max(0, Math.min(index, colors.length - 1));
  return colors[validIndex] as string;
};

// 处理图片加载错误
const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.style.display = 'none';
};

// 切换收藏状态
const toggleFavorite = (propertyId: string) => {
  const index = favorites.value.indexOf(propertyId);
  if (index > -1) {
    // 移除收藏
    favorites.value.splice(index, 1);
  } else {
    // 添加收藏
    favorites.value.push(propertyId);
  }
};

// 初始化
onMounted(async () => {
  try {
    await propertyStore.fetchProperties();
  } catch (error) {
    console.error('Error fetching properties:', error);
  }
});
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.home-page {
  .search-section {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    color: white;
    padding: 6rem 0;
    text-align: center;

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
      font-weight: 700;
    }

    p {
      font-size: 1.25rem;
      margin-bottom: 3rem;
      opacity: 0.9;
    }

    .search-form {
        background: white;
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        display: flex;
        flex-wrap: nowrap;
        gap: 1.5rem;
        align-items: center;
        text-align: left;

        .form-group {
          flex: 1;
          min-width: 150px;

          label {
            display: block;
            font-size: 0.875rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: var(--text-color);
          }

          input {
            width: 100%;
            padding: 0.875rem;
            border: 1px solid var(--border-color);
            border-radius: 8px;
            font-size: 1rem;
            transition: all 0.2s ease;

            &:focus {
              outline: none;
              border-color: var(--primary-color);
              box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
            }
          }

          .date-inputs {
            display: flex;
            gap: 0.75rem;

            input {
              flex: 1;
            }
          }
        }

        .search-btn {
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0.875rem 2.5rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;

          &:hover {
            background: var(--primary-color-dark);
            transform: translateY(-1px);
          }

          &:active {
            transform: translateY(1px);
          }
        }
      }

    @media (max-width: 1024px) {
      .search-form {
        flex-wrap: wrap;

        .form-group {
          flex: 1 1 200px;
        }

        .search-btn {
          flex: 1 1 100%;
          margin-top: 1rem;
        }
      }
    }

    @media (max-width: 768px) {
      .search-form {
        gap: 1rem;
        padding: 1.25rem;

        .form-group {
          flex: 1 1 100%;
        }

        .date-inputs {
          gap: 0.5rem;
        }

        .search-btn {
          padding: 1rem;
          font-size: 1.125rem;
        }
      }
    }
  }

  .filters-section {
    padding: 2rem 0;
    border-bottom: 1px solid var(--border-color);

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .filter-tabs {
      display: flex;
      gap: 1rem;
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }

      .filter-tab {
        padding: 0.75rem 1.5rem;
        border: 1px solid var(--border-color);
        border-radius: 24px;
        background: white;
        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        &.active {
          background: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
        }
      }
    }
  }

  .properties-section {
    padding: 4rem 0;

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .properties-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }

    .property-card {
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      }

      .property-image {
        position: relative;
        height: 200px;
        overflow: hidden;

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
            transition: transform 0.3s;
          }

          &:hover img {
            transform: scale(1.05);
          }
        }

        .property-favorite {
          position: absolute;
          top: 1rem;
          right: 1rem;

          .favorite-btn {
            background: white;
            border: none;
            border-radius: 50%;
            width: 36px;
            height: 36px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          }
        }
      }

      .property-info {
        padding: 1.5rem;

        .property-location {
          font-size: 0.875rem;
          color: var(--text-color-secondary);
          margin-bottom: 0.5rem;
        }

        .property-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--text-color);
        }

        .property-details {
          font-size: 0.875rem;
          color: var(--text-color-secondary);
          margin-bottom: 0.75rem;
        }

        .property-amenities {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;

          .amenity-tag {
            font-size: 0.75rem;
            color: var(--text-color-secondary);
            background: var(--background-light);
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
          }
        }

        .property-price {
          margin-bottom: 0.5rem;

          .price {
            font-size: 1.25rem;
            font-weight: 600;
            color: var(--text-color);
          }

          .price-unit {
            font-size: 0.875rem;
            color: var(--text-color-secondary);
          }
        }

        .property-rating {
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
    }

    .load-more {
      text-align: center;
      margin-top: 3rem;

      .load-more-btn {
        padding: 0.75rem 2rem;
        border: 1px solid var(--border-color);
        border-radius: 8px;
        background: white;
        font-size: 1rem;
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
</style>
