import type { Product, Category, Offer, Review } from '../types';

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    description: 'Latest electronic gadgets and devices',
    image: 'https://img.freepik.com/premium-photo/consumer-electronics-group-white-background_1275426-280.jpg?semt=ais_hybrid&w=740&q=80',
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '2',
    name: 'Clothing',
    description: 'Fashionable clothing for all seasons',
    image: 'https://asset20.ckassets.com/blog/wp-content/uploads/sites/5/2021/12/Womens-Clothing.jpg',
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '3',
    name: 'Home & Garden',
    description: 'Everything for your home and garden',
    image: 'https://m.media-amazon.com/images/I/71qslI7kilL._UF894,1000_QL80_.jpg',
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '4',
    name: 'Sports & Outdoors',
    description: 'Sports equipment and outdoor gear',
    image: 'https://static.seekingalpha.com/cdn/s3/uploads/getty_images/942206100/image_942206100.jpg?io=getty-c-crop-4-3',
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '5',
    name: 'Books',
    description: 'Books for all ages and interests',
    image: 'https://collegeinfogeek.com/wp-content/uploads/2018/11/Essential-Books.jpg',
    createdAt: new Date('2024-01-01').toISOString(),
  },
];

export const mockOffers: Offer[] = [
  {
    id: '1',
    title: 'Electronics Sale',
    description: 'Get 20% off on all electronics',
    discountPercentage: 20,
    startDate: new Date('2024-01-01').toISOString(),
    endDate: new Date('2024-12-31').toISOString(),
    isActive: true,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '2',
    title: 'Summer Clothing',
    description: '15% off on summer collection',
    discountPercentage: 15,
    startDate: new Date('2024-06-01').toISOString(),
    endDate: new Date('2024-08-31').toISOString(),
    isActive: true,
    createdAt: new Date('2024-06-01').toISOString(),
  },
  {
    id: '3',
    title: 'Home Essentials',
    description: '10% off on home & garden items',
    discountPercentage: 10,
    startDate: new Date('2024-01-01').toISOString(),
    endDate: new Date('2024-12-31').toISOString(),
    isActive: true,
    createdAt: new Date('2024-01-01').toISOString(),
  },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 7499,
    originalPrice: 9999,
    categoryId: '1',
    category: mockCategories[0],
    offerId: '1',
    offer: mockOffers[0],
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
    ],
    stock: 50,
    rating: 4.5,
    reviews: 128,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '2',
    name: 'Smartphone X Pro',
    description: 'Latest smartphone with advanced features',
    price: 67199,
    originalPrice: 84799,
    categoryId: '1',
    category: mockCategories[0],
    offerId: '1',
    offer: mockOffers[0],
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
    ],
    stock: 25,
    rating: 4.8,
    reviews: 89,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '3',
    name: 'Casual T-Shirt',
    description: 'Comfortable cotton t-shirt for everyday wear',
    price: 2079,
    originalPrice: 2499,
    categoryId: '2',
    category: mockCategories[1],
    offerId: '2',
    offer: mockOffers[1],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop',
    ],
    stock: 100,
    rating: 4.2,
    reviews: 56,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '4',
    name: 'Denim Jeans',
    description: 'Classic denim jeans with perfect fit',
    price: 4959,
    originalPrice: 6699,
    categoryId: '2',
    category: mockCategories[1],
    offerId: '2',
    offer: mockOffers[1],
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    ],
    stock: 75,
    rating: 4.4,
    reviews: 42,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '5',
    name: 'Garden Plant Pot',
    description: 'Beautiful ceramic plant pot for your garden',
    price: 2879,
    originalPrice: 3359,
    categoryId: '3',
    category: mockCategories[2],
    offerId: '3',
    offer: mockOffers[2],
    images: [
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=400&fit=crop',
    ],
    stock: 30,
    rating: 4.6,
    reviews: 23,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '6',
    name: 'Yoga Mat',
    description: 'Premium yoga mat for comfortable practice',
    price: 2479,
    categoryId: '4',
    category: mockCategories[3],
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    ],
    stock: 60,
    rating: 4.3,
    reviews: 67,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '7',
    name: 'The Great Gatsby',
    description: 'Classic novel by F. Scott Fitzgerald',
    price: 1079,
    categoryId: '5',
    category: mockCategories[4],
    images: [
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop',
    ],
    stock: 200,
    rating: 4.7,
    reviews: 156,
    createdAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '8',
    name: 'Laptop Stand',
    description: 'Adjustable laptop stand for better ergonomics',
    price: 4159,
    originalPrice: 5099,
    categoryId: '1',
    category: mockCategories[0],
    offerId: '1',
    offer: mockOffers[0],
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop',
    ],
    stock: 40,
    rating: 4.1,
    reviews: 34,
    createdAt: new Date('2024-01-01').toISOString(),
  },
];

export const mockReviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userId: 'user1',
    userName: 'John Doe',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop',
    rating: 5,
    comment: 'Excellent headphones! The sound quality is amazing and the noise cancellation works perfectly. Battery life is impressive too.',
    createdAt: new Date('2024-01-15').toISOString(),
    helpful: 12,
  },
  {
    id: '2',
    productId: '1',
    userId: 'user2',
    userName: 'Sarah Wilson',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop',
    rating: 4,
    comment: 'Great headphones overall. Comfortable to wear for long periods. Only giving 4 stars because the touch controls can be a bit sensitive.',
    createdAt: new Date('2024-01-20').toISOString(),
    helpful: 8,
  },
  {
    id: '3',
    productId: '1',
    userId: 'user3',
    userName: 'Mike Johnson',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop',
    rating: 5,
    comment: 'Best wireless headphones I\'ve ever owned. The sound is crystal clear and the build quality is top-notch.',
    createdAt: new Date('2024-01-25').toISOString(),
    helpful: 15,
  },
  {
    id: '4',
    productId: '2',
    userId: 'user4',
    userName: 'Emily Chen',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop',
    rating: 5,
    comment: 'This smartphone is incredible! The camera quality is outstanding and the performance is lightning fast.',
    createdAt: new Date('2024-02-01').toISOString(),
    helpful: 22,
  },
  {
    id: '5',
    productId: '2',
    userId: 'user5',
    userName: 'David Brown',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop',
    rating: 4,
    comment: 'Great phone with excellent features. The only downside is the battery life could be better.',
    createdAt: new Date('2024-02-05').toISOString(),
    helpful: 11,
  },
  {
    id: '6',
    productId: '3',
    userId: 'user6',
    userName: 'Lisa Anderson',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop',
    rating: 5,
    comment: 'Perfect fit and very comfortable. The material is high quality and the design is stylish.',
    createdAt: new Date('2024-02-10').toISOString(),
    helpful: 9,
  },
  {
    id: '7',
    productId: '4',
    userId: 'user7',
    userName: 'Alex Turner',
    userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50&h=50&fit=crop',
    rating: 4,
    comment: 'Good quality coffee maker. Easy to use and clean. Makes great coffee every time.',
    createdAt: new Date('2024-02-15').toISOString(),
    helpful: 7,
  },
  {
    id: '8',
    productId: '5',
    userId: 'user8',
    userName: 'Rachel Green',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop',
    rating: 5,
    comment: 'Amazing yoga mat! Perfect thickness and grip. Highly recommend for both beginners and advanced practitioners.',
    createdAt: new Date('2024-02-20').toISOString(),
    helpful: 14,
  },
];

// Local storage keys
export const STORAGE_KEYS = {
  PRODUCTS: 'ecommerce_products',
  CATEGORIES: 'ecommerce_categories',
  OFFERS: 'ecommerce_offers',
  ORDERS: 'ecommerce_orders',
  REVIEWS: 'ecommerce_reviews',
};

// Initialize local storage with mock data
export function initializeMockData() {
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(mockProducts));
  }
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(mockCategories));
  }
  if (!localStorage.getItem(STORAGE_KEYS.OFFERS)) {
    localStorage.setItem(STORAGE_KEYS.OFFERS, JSON.stringify(mockOffers));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(mockReviews));
  }
}

// Get data from local storage
export function getProducts(): Product[] {
  const products = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  return products ? JSON.parse(products) : [];
}

export function getCategories(): Category[] {
  const categories = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
  const result = categories ? JSON.parse(categories) : [];
  return result;
}

export function getOffers(): Offer[] {
  const offers = localStorage.getItem(STORAGE_KEYS.OFFERS);
  return offers ? JSON.parse(offers) : [];
}

export function getReviews(): Review[] {
  const reviews = localStorage.getItem(STORAGE_KEYS.REVIEWS);
  return reviews ? JSON.parse(reviews) : [];
}

export function getReviewsByProductId(productId: string): Review[] {
  const reviews = getReviews();
  return reviews.filter(review => review.productId === productId);
}

export function getOrders() {
  const orders = localStorage.getItem(STORAGE_KEYS.ORDERS);
  return orders ? JSON.parse(orders) : [];
}

// Save data to local storage
export function saveProducts(products: Product[]) {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

export function saveCategories(categories: Category[]) {
  localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
}

export function saveOffers(offers: Offer[]) {
  localStorage.setItem(STORAGE_KEYS.OFFERS, JSON.stringify(offers));
}

export function saveReviews(reviews: Review[]) {
  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
}

export function saveOrders(orders: any[]) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}
