<template>
  <div class="host-dashboard-page">
    <div class="container">
      <div class="dashboard-header">
        <h1>{{ t.dashboard.title }}</h1>
        <p>{{ t.dashboard.welcome }}</p>
      </div>

      <div class="dashboard-content">
        <div class="dashboard-sidebar">
          <div class="host-info">
            <div class="host-avatar">
              <img :src="user?.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=host%20avatar%20placeholder&image_size=square'" :alt="user?.name" />
            </div>
            <div class="host-details">
              <h3>{{ user?.name }}</h3>
              <p>{{ t.property.superhost }}</p>
            </div>
          </div>

          <nav class="dashboard-nav">
            <ul>
              <li class="active">
                <a href="#">{{ t.dashboard.title }}</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.yourListings }}</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.yourBookings }}</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.messages }}</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.reviews }}</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.earnings }}</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.calendar }}</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.settings }}</a>
              </li>
            </ul>
          </nav>
        </div>

        <div class="dashboard-main">
          <div class="dashboard-stats">
            <div class="stat-card">
              <div class="stat-icon bookings">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div class="stat-content">
                <h4>{{ t.dashboard.totalBookings }}</h4>
                <p class="stat-value">24</p>
                <p class="stat-change">+12% from last month</p>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon earnings">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div class="stat-content">
                <h4>{{ t.dashboard.totalEarnings }}</h4>
                <p class="stat-value">$4,820</p>
                <p class="stat-change">+8% from last month</p>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon properties">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </div>
              <div class="stat-content">
                <h4>{{ t.dashboard.yourListings }}</h4>
                <p class="stat-value">3</p>
                <p class="stat-change">+1 new property</p>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon rating">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <div class="stat-content">
                <h4>{{ t.dashboard.averageRating }}</h4>
                <p class="stat-value">4.9</p>
                <p class="stat-change">Based on 42 {{ t.property.reviews }}</p>
              </div>
            </div>
          </div>

          <div class="dashboard-sections">
            <div class="section-card upcoming-bookings">
              <div class="section-header">
                <h2>{{ t.dashboard.upcomingBookings }}</h2>
                <a href="#" class="view-all">{{ t.buttons.viewAll }}</a>
              </div>
              <div class="bookings-list">
                <div class="booking-item">
                  <div class="booking-info">
                    <h4>Modern Apartment in City Center</h4>
                    <p>John Doe • 2 {{ t.property.guests }}</p>
                    <p>{{ t.detail.checkIn }}: Jan 15, 2024 • {{ t.detail.checkOut }}: Jan 18, 2024</p>
                  </div>
                  <div class="booking-status">
                    <span class="status confirmed">{{ t.dashboard.confirmed }}</span>
                    <span class="booking-price">$450</span>
                  </div>
                </div>
                <div class="booking-item">
                  <div class="booking-info">
                    <h4>Cozy Cabin in the Woods</h4>
                    <p>Jane Smith • 4 {{ t.property.guests }}</p>
                    <p>{{ t.detail.checkIn }}: Jan 20, 2024 • {{ t.detail.checkOut }}: Jan 25, 2024</p>
                  </div>
                  <div class="booking-status">
                    <span class="status confirmed">{{ t.dashboard.confirmed }}</span>
                    <span class="booking-price">$750</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="section-card your-properties">
              <div class="section-header">
                <h2>{{ t.dashboard.yourListings }}</h2>
                <button class="add-property-btn">{{ t.buttons.addNew }}</button>
              </div>
              <div class="properties-list">
                <div class="property-item">
                  <div class="property-image">
                    <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20apartment%20exterior&image_size=landscape_4_3" alt="Modern Apartment" />
                  </div>
                  <div class="property-info">
                    <h4>Modern Apartment in City Center</h4>
                    <p>New York, NY • 2 {{ t.property.bedrooms }} • 4 {{ t.property.guests }}</p>
                    <div class="property-stats">
                      <span>4.8 (24 {{ t.property.reviews }})</span>
                      <span>$150/{{ t.property.night }}</span>
                    </div>
                  </div>
                  <div class="property-actions">
                    <button class="action-btn edit">{{ t.buttons.edit }}</button>
                    <button class="action-btn view">{{ t.buttons.view }}</button>
                  </div>
                </div>
                <div class="property-item">
                  <div class="property-image">
                    <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20cabin%20woods&image_size=landscape_4_3" alt="Cozy Cabin" />
                  </div>
                  <div class="property-info">
                    <h4>Cozy Cabin in the Woods</h4>
                    <p>Catskills, NY • 3 {{ t.property.bedrooms }} • 6 {{ t.property.guests }}</p>
                    <div class="property-stats">
                      <span>4.9 (18 {{ t.property.reviews }})</span>
                      <span>$150/{{ t.property.night }}</span>
                    </div>
                  </div>
                  <div class="property-actions">
                    <button class="action-btn edit">{{ t.buttons.edit }}</button>
                    <button class="action-btn view">{{ t.buttons.view }}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useLangStore } from '@/stores/langStore';

const router = useRouter();
const authStore = useAuthStore();
const langStore = useLangStore();
const { t } = langStore;

const user = ref(authStore.user);

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/signin');
  } else if (!authStore.isHost) {
    router.push('/');
  }
});
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.host-dashboard-page {
  min-height: 100vh;
  background: var(--background-light);
  padding: 4rem 0;

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  .dashboard-header {
    text-align: center;
    margin-bottom: 3rem;

    h1 {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: var(--text-color);
    }

    p {
      font-size: 1rem;
      color: var(--text-color-secondary);
    }
  }

  .dashboard-content {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 3rem;

    @media (max-width: 1024px) {
      grid-template-columns: 1fr;
    }
  }

  .dashboard-sidebar {
    .host-info {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 3rem;
      padding: 2rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

      .host-avatar {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .host-details {
        h3 {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
          color: var(--text-color);
        }

        p {
          font-size: 0.875rem;
          color: var(--primary-color);
          font-weight: 500;
        }
      }
    }

    .dashboard-nav {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      padding: 1rem 0;

      ul {
        list-style: none;

        li {
          &.active {
            a {
              background: var(--primary-color);
              color: white;
            }
          }

          a {
            display: block;
            padding: 0.75rem 2rem;
            text-decoration: none;
            color: var(--text-color);
            transition: all 0.2s;

            &:hover {
              background: var(--background-light);
            }
          }
        }
      }
    }
  }

  .dashboard-main {
    .dashboard-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;

      .stat-card {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        padding: 1.5rem;
        display: flex;
        align-items: center;
        gap: 1rem;

        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;

          &.bookings {
            background: var(--primary-color);
          }

          &.earnings {
            background: var(--success-color);
          }

          &.properties {
            background: var(--warning-color);
          }

          &.rating {
            background: var(--error-color);
          }
        }

        .stat-content {
          h4 {
            font-size: 0.875rem;
            font-weight: 500;
            color: var(--text-color-secondary);
            margin-bottom: 0.25rem;
          }

          .stat-value {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--text-color);
            margin-bottom: 0.25rem;
          }

          .stat-change {
            font-size: 0.75rem;
            color: var(--text-color-secondary);
          }
        }
      }
    }

    .dashboard-sections {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;

      .section-card {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        padding: 2rem;

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;

          h2 {
            font-size: 1.25rem;
            font-weight: 600;
            color: var(--text-color);
          }

          .view-all {
            font-size: 0.875rem;
            color: var(--primary-color);
            text-decoration: none;

            &:hover {
              text-decoration: underline;
            }
          }

          .add-property-btn {
            padding: 0.5rem 1rem;
            background: var(--primary-color);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s;

            &:hover {
              background: var(--primary-color-dark);
            }
          }
        }

        .bookings-list {
          .booking-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            border-bottom: 1px solid var(--border-color);

            &:last-child {
              border-bottom: none;
            }

            .booking-info {
              h4 {
                font-size: 1rem;
                font-weight: 600;
                color: var(--text-color);
                margin-bottom: 0.25rem;
              }

              p {
                font-size: 0.875rem;
                color: var(--text-color-secondary);
                margin-bottom: 0.25rem;
              }
            }

            .booking-status {
              text-align: right;

              .status {
                display: inline-block;
                padding: 0.25rem 0.75rem;
                border-radius: 12px;
                font-size: 0.75rem;
                font-weight: 500;
                margin-bottom: 0.5rem;

                &.confirmed {
                  background: rgba(76, 175, 80, 0.1);
                  color: var(--success-color);
                }
              }

              .booking-price {
                font-size: 1rem;
                font-weight: 600;
                color: var(--text-color);
              }
            }
          }
        }

        .properties-list {
          .property-item {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            padding: 1rem;
            border-bottom: 1px solid var(--border-color);

            &:last-child {
              border-bottom: none;
            }

            .property-image {
              width: 120px;
              height: 80px;
              border-radius: 8px;
              overflow: hidden;

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
            }

            .property-info {
              flex: 1;

              h4 {
                font-size: 1rem;
                font-weight: 600;
                color: var(--text-color);
                margin-bottom: 0.25rem;
              }

              p {
                font-size: 0.875rem;
                color: var(--text-color-secondary);
                margin-bottom: 0.5rem;
              }

              .property-stats {
                display: flex;
                gap: 1rem;

                span {
                  font-size: 0.75rem;
                  color: var(--text-color-secondary);
                }
              }
            }

            .property-actions {
              display: flex;
              gap: 0.5rem;

              .action-btn {
                padding: 0.5rem 1rem;
                border: 1px solid var(--border-color);
                border-radius: 8px;
                background: white;
                font-size: 0.75rem;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s;

                &.edit {
                  &:hover {
                    border-color: var(--primary-color);
                    color: var(--primary-color);
                  }
                }

                &.view {
                  background: var(--primary-color);
                  color: white;
                  border-color: var(--primary-color);

                  &:hover {
                    background: var(--primary-color-dark);
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
</style>
