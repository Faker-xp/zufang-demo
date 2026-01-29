import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

type LangCode = 'en' | 'zh';

export const useLangStore = defineStore('lang', () => {
  // 语言状态
  const currentLang = ref<LangCode>('en'); // 默认英文

  // 定义翻译类型
  interface Translation {
    nav: {
      home: string;
      stays: string;
      becomeHost: string;
      signIn: string;
      signUp: string;
      logout: string;
    };
    search: {
      title: string;
      subtitle: string;
      location: string;
      dates: string;
      guests: string;
      where: string;
      search: string;
    };
    filters: {
      all: string;
      homes: string;
      apartments: string;
      cabins: string;
      villas: string;
      hotels: string;
    };
    property: {
      bedrooms: string;
      bathrooms: string;
      guests: string;
      night: string;
      reviews: string;
      more: string;
      superhost: string;
    };
    buttons: {
      loadMore: string;
      bookNow: string;
      contactHost: string;
      showAllReviews: string;
      viewAll: string;
      addNew: string;
      edit: string;
      view: string;
    };
    detail: {
      about: string;
      amenities: string;
      rules: string;
      reviews: string;
      checkIn: string;
      checkOut: string;
      cleaningFee: string;
      serviceFee: string;
      total: string;
      hostedBy: string;
    };
    signIn: {
      title: string;
      subtitle: string;
      email: string;
      password: string;
      remember: string;
      forgotPassword: string;
      signingIn: string;
      signIn: string;
      or: string;
      google: string;
      facebook: string;
      noAccount: string;
      signUp: string;
      errors: {
        signInFailed: string;
      };
    };
    signUp: {
      title: string;
      subtitle: string;
      firstName: string;
      lastName: string;
      email: string;
      password: string;
      confirmPassword: string;
      terms: string;
      termsLink: string;
      privacyLink: string;
      signingUp: string;
      signUp: string;
      haveAccount: string;
      signIn: string;
      errors: {
        passwordsDontMatch: string;
        agreeToTerms: string;
        signUpFailed: string;
      };
    };
    dashboard: {
      title: string;
      welcome: string;
      yourListings: string;
      yourBookings: string;
      performance: string;
      messages: string;
      reviews: string;
      settings: string;
      earnings: string;
      calendar: string;
      totalBookings: string;
      totalEarnings: string;
      averageRating: string;
      upcomingBookings: string;
      confirmed: string;
    };
    profile: {
      title: string;
      personalInfo: string;
      accountSettings: string;
      security: string;
      payments: string;
      notifications: string;
      save: string;
      cancel: string;
      subtitle: string;
      bookings: string;
    };
    booking: {
      submitted: string;
      failed: string;
    };
    footer: {
      support: string;
      hosting: string;
      company: string;
      helpCentre: string;
      airCover: string;
      discrimination: string;
      disabilities: string;
      cancellation: string;
      localHome: string;
      coverForHosts: string;
      resources: string;
      community: string;
      responsibly: string;
      newsroom: string;
      newFeatures: string;
      careers: string;
      investors: string;
      giftCards: string;
      copyright: string;
      privacy: string;
      terms: string;
      contact: string;
    };
    logo: {
      name: string;
    };
  }

  // 语言包
  const translations: Record<LangCode, Translation> = {
    en: {
      // 导航栏
      nav: {
        home: 'Home',
        stays: 'Stays',
        becomeHost: 'Become a host',
        signIn: 'Sign in',
        signUp: 'Sign up',
        logout: 'Sign out'
      },
      // 首页搜索
      search: {
        title: 'Find Your Perfect Stay',
        subtitle: 'Discover unique homes and experiences around the world',
        location: 'Location',
        dates: 'Dates',
        guests: 'Guests',
        where: 'Where are you going?',
        search: 'Search'
      },
      // 筛选器
      filters: {
        all: 'All',
        homes: 'Homes',
        apartments: 'Apartments',
        cabins: 'Cabins',
        villas: 'Villas',
        hotels: 'Hotels'
      },
      // 房源卡片
      property: {
        bedrooms: 'bedrooms',
        bathrooms: 'bathrooms',
        guests: 'guests',
        night: 'night',
        reviews: 'reviews',
        more: 'more',
        superhost: 'Superhost'
      },
      // 按钮
      buttons: {
        loadMore: 'Load More',
        bookNow: 'Book now',
        contactHost: 'Contact host',
        showAllReviews: 'Show all reviews',
        viewAll: 'View All',
        addNew: 'Add New Property',
        edit: 'Edit',
        view: 'View'
      },
      // 详情页
      detail: {
        about: 'About this space',
        amenities: 'Amenities',
        rules: 'House rules',
        reviews: 'Reviews',
        checkIn: 'Check-in',
        checkOut: 'Check-out',
        cleaningFee: 'Cleaning fee',
        serviceFee: 'Service fee',
        total: 'Total',
        hostedBy: 'Hosted by'
      },
      // 登录页
      signIn: {
        title: 'Sign in',
        subtitle: 'Welcome back to your account',
        email: 'Email',
        password: 'Password',
        remember: 'Remember me',
        forgotPassword: 'Forgot password?',
        signingIn: 'Signing in...',
        signIn: 'Sign in',
        or: 'or',
        google: 'Continue with Google',
        facebook: 'Continue with Facebook',
        noAccount: "Don't have an account?",
        signUp: 'Sign up',
        errors: {
          signInFailed: 'Failed to sign in. Please check your credentials and try again.'
        }
      },
      // 注册页
      signUp: {
        title: 'Sign up',
        subtitle: 'Create an account to start your journey',
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        terms: 'I agree to the',
        termsLink: 'Terms and Conditions',
        privacyLink: 'Privacy Policy',
        signingUp: 'Signing up...',
        signUp: 'Sign up',
        haveAccount: 'Already have an account?',
        signIn: 'Sign in',
        errors: {
          passwordsDontMatch: 'Passwords do not match',
          agreeToTerms: 'Please agree to the Terms and Conditions',
          signUpFailed: 'Failed to sign up. Please try again.'
        }
      },
      // 仪表盘
      dashboard: {
        title: 'Host Dashboard',
        welcome: 'Welcome back',
        yourListings: 'Your Listings',
        yourBookings: 'Your Bookings',
        performance: 'Performance',
        messages: 'Messages',
        reviews: 'Reviews',
        settings: 'Settings',
        earnings: 'Earnings',
        calendar: 'Calendar',
        totalBookings: 'Total Bookings',
        totalEarnings: 'Total Earnings',
        averageRating: 'Average Rating',
        upcomingBookings: 'Upcoming Bookings',
        confirmed: 'Confirmed'
      },
      // 个人资料
      profile: {
        title: 'Profile',
        personalInfo: 'Personal Information',
        accountSettings: 'Account Settings',
        security: 'Security',
        payments: 'Payments',
        notifications: 'Notifications',
        save: 'Save',
        cancel: 'Cancel',
        subtitle: 'Manage your account settings and preferences',
        bookings: 'Bookings'
      },
      // 预订
      booking: {
        submitted: 'Booking request submitted!',
        failed: 'Failed to book property. Please try again.'
      },
      // 页脚
      footer: {
        support: 'Support',
        hosting: 'Hosting',
        company: 'Localhost',
        helpCentre: 'Help Centre',
        airCover: 'AirCover',
        discrimination: 'Combating discrimination',
        disabilities: 'Supporting people with disabilities',
        cancellation: 'Cancellation options',
        localHome: 'Local home',
        coverForHosts: 'Cover for hosts',
        resources: 'Hosting resources',
        community: 'Community forum',
        responsibly: 'Hosting responsibly',
        newsroom: 'Newsroom',
        newFeatures: 'New Features',
        careers: 'Careers',
        investors: 'Investors',
        giftCards: 'Gift cards',
        copyright: '© 2023 Localhost, Inc. All Rights Reserved',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        contact: 'Contact us'
      },
      // Logo
      logo: {
        name: 'Localhost'
      }
    },
    zh: {
      // 导航栏
      nav: {
        home: '首页',
        stays: '住宿',
        becomeHost: '成为房东',
        signIn: '登录',
        signUp: '注册',
        logout: '退出登录'
      },
      // 首页搜索
      search: {
        title: '寻找您的完美住宿',
        subtitle: '发现世界各地的独特住所和体验',
        location: '位置',
        dates: '日期',
        guests: '房客',
        where: '您要去哪里？',
        search: '搜索'
      },
      // 筛选器
      filters: {
        all: '全部',
        homes: '住宅',
        apartments: '公寓',
        cabins: '小屋',
        villas: '别墅',
        hotels: '酒店'
      },
      // 房源卡片
      property: {
        bedrooms: '卧室',
        bathrooms: '浴室',
        guests: '房客',
        night: '晚',
        reviews: '评价',
        more: '更多',
        superhost: '超赞房东'
      },
      // 按钮
      buttons: {
        loadMore: '加载更多',
        bookNow: '立即预订',
        contactHost: '联系房东',
        showAllReviews: '查看全部评价',
        viewAll: '查看全部',
        addNew: '添加新房源',
        edit: '编辑',
        view: '查看'
      },
      // 详情页
      detail: {
        about: '关于这个空间',
        amenities: '设施',
        rules: '房屋规则',
        reviews: '评价',
        checkIn: '入住',
        checkOut: '退房',
        cleaningFee: '清洁费',
        serviceFee: '服务费',
        total: '总计',
        hostedBy: '房东'
      },
      // 登录页
      signIn: {
        title: '登录',
        subtitle: '欢迎回到您的账户',
        email: '邮箱',
        password: '密码',
        remember: '记住我',
        forgotPassword: '忘记密码？',
        signingIn: '登录中...',
        signIn: '登录',
        or: '或',
        google: '使用 Google 继续',
        facebook: '使用 Facebook 继续',
        noAccount: '还没有账户？',
        signUp: '注册',
        errors: {
          signInFailed: '登录失败，请检查您的凭据并重试。'
        }
      },
      // 注册页
      signUp: {
        title: '注册',
        subtitle: '创建账户开始您的旅程',
        firstName: '名字',
        lastName: '姓氏',
        email: '邮箱',
        password: '密码',
        confirmPassword: '确认密码',
        terms: '我同意',
        termsLink: '条款和条件',
        privacyLink: '隐私政策',
        signingUp: '注册中...',
        signUp: '注册',
        haveAccount: '已经有账户？',
        signIn: '登录',
        errors: {
          passwordsDontMatch: '密码不匹配',
          agreeToTerms: '请同意条款和条件',
          signUpFailed: '注册失败，请重试。'
        }
      },
      // 仪表盘
      dashboard: {
        title: '房东仪表盘',
        welcome: '欢迎回来',
        yourListings: '您的房源',
        yourBookings: '您的预订',
        performance: '业绩',
        messages: '消息',
        reviews: '评价',
        settings: '设置',
        earnings: '收益',
        calendar: '日历',
        totalBookings: '总预订数',
        totalEarnings: '总收益',
        averageRating: '平均评分',
        upcomingBookings: '即将到来的预订',
        confirmed: '已确认'
      },
      // 个人资料
      profile: {
        title: '个人资料',
        personalInfo: '个人信息',
        accountSettings: '账户设置',
        security: '安全',
        payments: '支付',
        notifications: '通知',
        save: '保存',
        cancel: '取消',
        subtitle: '管理您的账户设置和偏好',
        bookings: '预订'
      },
      // 预订
      booking: {
        submitted: '预订请求已提交！',
        failed: '预订失败，请重试。'
      },
      // 页脚
      footer: {
        support: '支持',
        hosting: '房东',
        company: 'Localhost',
        helpCentre: '帮助中心',
        airCover: 'AirCover 保障',
        discrimination: '反对歧视',
        disabilities: '支持残障人士',
        cancellation: '取消选项',
        localHome: '本地住宿',
        coverForHosts: '房东保障',
        resources: '房东资源',
        community: '社区论坛',
        responsibly: '负责任地 hosting',
        newsroom: '新闻中心',
        newFeatures: '新功能',
        careers: '职业机会',
        investors: '投资者',
        giftCards: '礼品卡',
        copyright: '© 2023 Localhost, Inc. 保留所有权利',
        privacy: '隐私政策',
        terms: '条款与条件',
        contact: '联系我们'
      },
      // Logo
      logo: {
        name: 'Localhost'
      }
    }
  };

  // 获取当前语言的翻译
  const t = computed((): Translation => {
    return translations[currentLang.value];
  });

  // 切换语言
  function toggleLang() {
    currentLang.value = currentLang.value === 'en' ? 'zh' : 'en';
  }

  // 设置语言
  function setLang(lang: LangCode) {
    currentLang.value = lang;
  }

  return {
    currentLang,
    t,
    toggleLang,
    setLang
  };
});
