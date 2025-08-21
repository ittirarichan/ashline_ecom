import type { Product, Category, Offer, Review, User, Order, CartItem, WishlistItem } from '../types';

// Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const USE_LOCAL_STORAGE = import.meta.env.VITE_USE_LOCAL_STORAGE === 'true' || true; // Default to true for fallback

// Local storage keys
const STORAGE_KEYS = {
  PRODUCTS: 'ecommerce_products',
  CATEGORIES: 'ecommerce_categories',
  OFFERS: 'ecommerce_offers',
  ORDERS: 'ecommerce_orders',
  REVIEWS: 'ecommerce_reviews',
  USERS: 'ecommerce_users',
  CART: 'ecommerce_cart',
  WISHLIST: 'ecommerce_wishlist',
};



// Generic API functions
async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    // Fallback to local storage if API fails
    throw error;
  }
}

// Local storage functions
function getFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage for key ${key}:`, error);
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving to localStorage for key ${key}:`, error);
  }
}

// Product API
export const productAPI = {
  async getAll(): Promise<Product[]> {
    if (USE_LOCAL_STORAGE) {
      return getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
    }
    return apiRequest<Product[]>('products');
  },

  async getById(id: string): Promise<Product | null> {
    if (USE_LOCAL_STORAGE) {
      const products = getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
      return products.find(p => p.id === id) || null;
    }
    try {
      return await apiRequest<Product>(`products/${id}`);
    } catch {
      return null;
    }
  },

  async getByCategory(categoryId: string): Promise<Product[]> {
    if (USE_LOCAL_STORAGE) {
      const products = getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
      return products.filter(p => p.categoryId === categoryId);
    }
    return apiRequest<Product[]>(`products?categoryId=${categoryId}`);
  },

  async search(query: string): Promise<Product[]> {
    if (USE_LOCAL_STORAGE) {
      const products = getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
      const lowercaseQuery = query.toLowerCase();
      return products.filter(p => 
        p.name.toLowerCase().includes(lowercaseQuery) ||
        p.description.toLowerCase().includes(lowercaseQuery)
      );
    }
    return apiRequest<Product[]>(`products?q=${encodeURIComponent(query)}`);
  },

  async create(product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    if (USE_LOCAL_STORAGE) {
      const products = getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
      products.push(newProduct);
      saveToStorage(STORAGE_KEYS.PRODUCTS, products);
      return newProduct;
    }

    return apiRequest<Product>('products', {
      method: 'POST',
      body: JSON.stringify(newProduct),
    });
  },

  async update(id: string, updates: Partial<Product>): Promise<Product> {
    if (USE_LOCAL_STORAGE) {
      const products = getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
      const index = products.findIndex(p => p.id === id);
      if (index === -1) throw new Error('Product not found');
      
      products[index] = { ...products[index], ...updates };
      saveToStorage(STORAGE_KEYS.PRODUCTS, products);
      return products[index];
    }

    return apiRequest<Product>(`products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  async delete(id: string): Promise<void> {
    if (USE_LOCAL_STORAGE) {
      const products = getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
      const filtered = products.filter(p => p.id !== id);
      saveToStorage(STORAGE_KEYS.PRODUCTS, filtered);
      return;
    }

    await apiRequest(`products/${id}`, {
      method: 'DELETE',
    });
  },
};

// Category API
export const categoryAPI = {
  async getAll(): Promise<Category[]> {
    if (USE_LOCAL_STORAGE) {
      return getFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, []);
    }
    return apiRequest<Category[]>('categories');
  },

  async getById(id: string): Promise<Category | null> {
    if (USE_LOCAL_STORAGE) {
      const categories = getFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, []);
      return categories.find(c => c.id === id) || null;
    }
    try {
      return await apiRequest<Category>(`categories/${id}`);
    } catch {
      return null;
    }
  },

  async create(category: Omit<Category, 'id' | 'createdAt'>): Promise<Category> {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    if (USE_LOCAL_STORAGE) {
      const categories = getFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, []);
      categories.push(newCategory);
      saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
      return newCategory;
    }

    return apiRequest<Category>('categories', {
      method: 'POST',
      body: JSON.stringify(newCategory),
    });
  },

  async update(id: string, updates: Partial<Category>): Promise<Category> {
    if (USE_LOCAL_STORAGE) {
      const categories = getFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, []);
      const index = categories.findIndex(c => c.id === id);
      if (index === -1) throw new Error('Category not found');
      
      categories[index] = { ...categories[index], ...updates };
      saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
      return categories[index];
    }

    return apiRequest<Category>(`categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  async delete(id: string): Promise<void> {
    if (USE_LOCAL_STORAGE) {
      const categories = getFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, []);
      const filtered = categories.filter(c => c.id !== id);
      saveToStorage(STORAGE_KEYS.CATEGORIES, filtered);
      return;
    }

    await apiRequest(`categories/${id}`, {
      method: 'DELETE',
    });
  },
};

// Offer API
export const offerAPI = {
  async getAll(): Promise<Offer[]> {
    if (USE_LOCAL_STORAGE) {
      return getFromStorage<Offer[]>(STORAGE_KEYS.OFFERS, []);
    }
    return apiRequest<Offer[]>('offers');
  },

  async getActive(): Promise<Offer[]> {
    if (USE_LOCAL_STORAGE) {
      const offers = getFromStorage<Offer[]>(STORAGE_KEYS.OFFERS, []);
      const now = new Date();
      return offers.filter(offer => 
        offer.isActive && 
        new Date(offer.startDate) <= now && 
        new Date(offer.endDate) >= now
      );
    }
    return apiRequest<Offer[]>('offers?isActive=true');
  },

  async create(offer: Omit<Offer, 'id' | 'createdAt'>): Promise<Offer> {
    const newOffer: Offer = {
      ...offer,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    if (USE_LOCAL_STORAGE) {
      const offers = getFromStorage<Offer[]>(STORAGE_KEYS.OFFERS, []);
      offers.push(newOffer);
      saveToStorage(STORAGE_KEYS.OFFERS, offers);
      return newOffer;
    }

    return apiRequest<Offer>('offers', {
      method: 'POST',
      body: JSON.stringify(newOffer),
    });
  },

  async update(id: string, updates: Partial<Offer>): Promise<Offer> {
    if (USE_LOCAL_STORAGE) {
      const offers = getFromStorage<Offer[]>(STORAGE_KEYS.OFFERS, []);
      const index = offers.findIndex(o => o.id === id);
      if (index === -1) throw new Error('Offer not found');
      
      offers[index] = { ...offers[index], ...updates };
      saveToStorage(STORAGE_KEYS.OFFERS, offers);
      return offers[index];
    }

    return apiRequest<Offer>(`offers/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  async delete(id: string): Promise<void> {
    if (USE_LOCAL_STORAGE) {
      const offers = getFromStorage<Offer[]>(STORAGE_KEYS.OFFERS, []);
      const filtered = offers.filter(o => o.id !== id);
      saveToStorage(STORAGE_KEYS.OFFERS, filtered);
      return;
    }

    await apiRequest(`offers/${id}`, {
      method: 'DELETE',
    });
  },
};

// Review API
export const reviewAPI = {
  async getByProduct(productId: string): Promise<Review[]> {
    if (USE_LOCAL_STORAGE) {
      const reviews = getFromStorage<Review[]>(STORAGE_KEYS.REVIEWS, []);
      return reviews.filter(r => r.productId === productId);
    }
    return apiRequest<Review[]>(`reviews?productId=${productId}`);
  },

  async create(review: Omit<Review, 'id' | 'createdAt'>): Promise<Review> {
    const newReview: Review = {
      ...review,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    if (USE_LOCAL_STORAGE) {
      const reviews = getFromStorage<Review[]>(STORAGE_KEYS.REVIEWS, []);
      reviews.push(newReview);
      saveToStorage(STORAGE_KEYS.REVIEWS, reviews);
      return newReview;
    }

    return apiRequest<Review>('reviews', {
      method: 'POST',
      body: JSON.stringify(newReview),
    });
  },

  async update(id: string, updates: Partial<Review>): Promise<Review> {
    if (USE_LOCAL_STORAGE) {
      const reviews = getFromStorage<Review[]>(STORAGE_KEYS.REVIEWS, []);
      const index = reviews.findIndex(r => r.id === id);
      if (index === -1) throw new Error('Review not found');
      
      reviews[index] = { ...reviews[index], ...updates };
      saveToStorage(STORAGE_KEYS.REVIEWS, reviews);
      return reviews[index];
    }

    return apiRequest<Review>(`reviews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  async delete(id: string): Promise<void> {
    if (USE_LOCAL_STORAGE) {
      const reviews = getFromStorage<Review[]>(STORAGE_KEYS.REVIEWS, []);
      const filtered = reviews.filter(r => r.id !== id);
      saveToStorage(STORAGE_KEYS.REVIEWS, filtered);
      return;
    }

    await apiRequest(`reviews/${id}`, {
      method: 'DELETE',
    });
  },
};

// Order API
export const orderAPI = {
  async getAll(): Promise<Order[]> {
    if (USE_LOCAL_STORAGE) {
      return getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    }
    return apiRequest<Order[]>('orders');
  },

  async getByUser(userId: string): Promise<Order[]> {
    if (USE_LOCAL_STORAGE) {
      const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
      return orders.filter(o => o.userId === userId);
    }
    return apiRequest<Order[]>(`orders?userId=${userId}`);
  },

  async create(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (USE_LOCAL_STORAGE) {
      const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
      orders.push(newOrder);
      saveToStorage(STORAGE_KEYS.ORDERS, orders);
      return newOrder;
    }

    return apiRequest<Order>('orders', {
      method: 'POST',
      body: JSON.stringify(newOrder),
    });
  },

  async update(id: string, updates: Partial<Order>): Promise<Order> {
    if (USE_LOCAL_STORAGE) {
      const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
      const index = orders.findIndex(o => o.id === id);
      if (index === -1) throw new Error('Order not found');
      
      orders[index] = { 
        ...orders[index], 
        ...updates, 
        updatedAt: new Date().toISOString() 
      };
      saveToStorage(STORAGE_KEYS.ORDERS, orders);
      return orders[index];
    }

    return apiRequest<Order>(`orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ ...updates, updatedAt: new Date().toISOString() }),
    });
  },

  async delete(id: string): Promise<void> {
    if (USE_LOCAL_STORAGE) {
      const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
      const filtered = orders.filter(o => o.id !== id);
      saveToStorage(STORAGE_KEYS.ORDERS, filtered);
      return;
    }

    await apiRequest(`orders/${id}`, {
      method: 'DELETE',
    });
  },
};

// Cart API (local storage only for user experience)
export const cartAPI = {
  getItems(): CartItem[] {
    return getFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  },

  addItem(item: CartItem): void {
    const items = this.getItems();
    const existingIndex = items.findIndex(i => i.productId === item.productId);
    
    if (existingIndex >= 0) {
      items[existingIndex].quantity += item.quantity;
    } else {
      items.push(item);
    }
    
    saveToStorage(STORAGE_KEYS.CART, items);
  },

  updateQuantity(productId: string, quantity: number): void {
    const items = this.getItems();
    const index = items.findIndex(i => i.productId === productId);
    
    if (index >= 0) {
      if (quantity <= 0) {
        items.splice(index, 1);
      } else {
        items[index].quantity = quantity;
      }
      saveToStorage(STORAGE_KEYS.CART, items);
    }
  },

  removeItem(productId: string): void {
    const items = this.getItems();
    const filtered = items.filter(i => i.productId !== productId);
    saveToStorage(STORAGE_KEYS.CART, filtered);
  },

  clear(): void {
    saveToStorage(STORAGE_KEYS.CART, []);
  },

  getTotal(): { totalItems: number; totalAmount: number } {
    const items = this.getItems();
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    return { totalItems, totalAmount };
  },
};

// Wishlist API (local storage only for user experience)
export const wishlistAPI = {
  getItems(): WishlistItem[] {
    return getFromStorage<WishlistItem[]>(STORAGE_KEYS.WISHLIST, []);
  },

  addItem(item: WishlistItem): void {
    const items = this.getItems();
    const exists = items.some(i => i.productId === item.productId);
    
    if (!exists) {
      items.push(item);
      saveToStorage(STORAGE_KEYS.WISHLIST, items);
    }
  },

  removeItem(productId: string): void {
    const items = this.getItems();
    const filtered = items.filter(i => i.productId !== productId);
    saveToStorage(STORAGE_KEYS.WISHLIST, filtered);
  },

  isInWishlist(productId: string): boolean {
    const items = this.getItems();
    return items.some(i => i.productId === productId);
  },

  clear(): void {
    saveToStorage(STORAGE_KEYS.WISHLIST, []);
  },
};

// Auth API (simplified for demo)
export const authAPI = {
  async login(email: string, password: string): Promise<User | null> {
    // In a real app, this would validate against a backend
    if (email === 'admin@ashline.com' && password === 'admin123') {
      return {
        id: '1',
        email: 'admin@ashline.com',
        name: 'Admin User',
        role: 'admin',
        createdAt: '2024-01-01T00:00:00.000Z',
      };
    }
    if (email === 'user@ashline.com' && password === 'user123') {
      return {
        id: '2',
        email: 'user@ashline.com',
        name: 'Regular User',
        role: 'user',
        createdAt: '2024-01-01T00:00:00.000Z',
      };
    }
    return null;
  },

  async register(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    if (USE_LOCAL_STORAGE) {
      const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, []);
      users.push(newUser);
      saveToStorage(STORAGE_KEYS.USERS, users);
      return newUser;
    }

    return apiRequest<User>('users', {
      method: 'POST',
      body: JSON.stringify(newUser),
    });
  },
};

// Initialize data if using local storage
export function initializeData() {
  if (USE_LOCAL_STORAGE) {
    // Import mock data only when needed
    import('./mockData').then(({ mockProducts, mockCategories, mockOffers, mockReviews }) => {
      if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        saveToStorage(STORAGE_KEYS.PRODUCTS, mockProducts);
      }
      if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
        saveToStorage(STORAGE_KEYS.CATEGORIES, mockCategories);
      }
      if (!localStorage.getItem(STORAGE_KEYS.OFFERS)) {
        saveToStorage(STORAGE_KEYS.OFFERS, mockOffers);
      }
      if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
        saveToStorage(STORAGE_KEYS.REVIEWS, mockReviews);
      }
    });
  }
}
