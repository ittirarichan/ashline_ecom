import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Product, Category, Offer, Review, Order } from '../types';
import { 
  productAPI, 
  categoryAPI, 
  offerAPI, 
  reviewAPI, 
  orderAPI,
  initializeData 
} from '../services/api';

// State interfaces
interface DataState {
  products: Product[];
  categories: Category[];
  offers: Offer[];
  reviews: Review[];
  orders: Order[];
  loading: {
    products: boolean;
    categories: boolean;
    offers: boolean;
    reviews: boolean;
    orders: boolean;
  };
  error: {
    products: string | null;
    categories: string | null;
    offers: string | null;
    reviews: string | null;
    orders: string | null;
  };
}

// Action types
type DataAction =
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'SET_CATEGORIES'; payload: Category[] }
  | { type: 'SET_OFFERS'; payload: Offer[] }
  | { type: 'SET_REVIEWS'; payload: Review[] }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: { id: string; updates: Partial<Product> } }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: { id: string; updates: Partial<Category> } }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'ADD_OFFER'; payload: Offer }
  | { type: 'UPDATE_OFFER'; payload: { id: string; updates: Partial<Offer> } }
  | { type: 'DELETE_OFFER'; payload: string }
  | { type: 'ADD_REVIEW'; payload: Review }
  | { type: 'UPDATE_REVIEW'; payload: { id: string; updates: Partial<Review> } }
  | { type: 'DELETE_REVIEW'; payload: string }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER'; payload: { id: string; updates: Partial<Order> } }
  | { type: 'DELETE_ORDER'; payload: string }
  | { type: 'SET_LOADING'; payload: { key: keyof DataState['loading']; value: boolean } }
  | { type: 'SET_ERROR'; payload: { key: keyof DataState['error']; value: string | null } };

// Initial state
const initialState: DataState = {
  products: [],
  categories: [],
  offers: [],
  reviews: [],
  orders: [],
  loading: {
    products: false,
    categories: false,
    offers: false,
    reviews: false,
    orders: false,
  },
  error: {
    products: null,
    categories: null,
    offers: null,
    reviews: null,
    orders: null,
  },
};

// Reducer
function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload };
    case 'SET_OFFERS':
      return { ...state, offers: action.payload };
    case 'SET_REVIEWS':
      return { ...state, reviews: action.payload };
    case 'SET_ORDERS':
      return { ...state, orders: action.payload };
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? { ...p, ...action.payload.updates } : p
        ),
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
      };
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };
    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map(c =>
          c.id === action.payload.id ? { ...c, ...action.payload.updates } : c
        ),
      };
    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter(c => c.id !== action.payload),
      };
    case 'ADD_OFFER':
      return { ...state, offers: [...state.offers, action.payload] };
    case 'UPDATE_OFFER':
      return {
        ...state,
        offers: state.offers.map(o =>
          o.id === action.payload.id ? { ...o, ...action.payload.updates } : o
        ),
      };
    case 'DELETE_OFFER':
      return {
        ...state,
        offers: state.offers.filter(o => o.id !== action.payload),
      };
    case 'ADD_REVIEW':
      return { ...state, reviews: [...state.reviews, action.payload] };
    case 'UPDATE_REVIEW':
      return {
        ...state,
        reviews: state.reviews.map(r =>
          r.id === action.payload.id ? { ...r, ...action.payload.updates } : r
        ),
      };
    case 'DELETE_REVIEW':
      return {
        ...state,
        reviews: state.reviews.filter(r => r.id !== action.payload),
      };
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] };
    case 'UPDATE_ORDER':
      return {
        ...state,
        orders: state.orders.map(o =>
          o.id === action.payload.id ? { ...o, ...action.payload.updates } : o
        ),
      };
    case 'DELETE_ORDER':
      return {
        ...state,
        orders: state.orders.filter(o => o.id !== action.payload),
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: { ...state.loading, [action.payload.key]: action.payload.value },
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: { ...state.error, [action.payload.key]: action.payload.value },
      };
    default:
      return state;
  }
}

// Context interface
interface DataContextType extends DataState {
  // Product actions
  fetchProducts: () => Promise<void>;
  fetchProductById: (id: string) => Promise<Product | null>;
  createProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<Product>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;
  searchProducts: (query: string) => Promise<Product[]>;
  getProductsByCategory: (categoryId: string) => Promise<Product[]>;
  
  // Category actions
  fetchCategories: () => Promise<void>;
  fetchCategoryById: (id: string) => Promise<Category | null>;
  createCategory: (category: Omit<Category, 'id' | 'createdAt'>) => Promise<Category>;
  updateCategory: (id: string, updates: Partial<Category>) => Promise<Category>;
  deleteCategory: (id: string) => Promise<void>;
  
  // Offer actions
  fetchOffers: () => Promise<void>;
  fetchActiveOffers: () => Promise<Offer[]>;
  createOffer: (offer: Omit<Offer, 'id' | 'createdAt'>) => Promise<Offer>;
  updateOffer: (id: string, updates: Partial<Offer>) => Promise<Offer>;
  deleteOffer: (id: string) => Promise<void>;
  
  // Review actions
  fetchReviewsByProduct: (productId: string) => Promise<Review[]>;
  createReview: (review: Omit<Review, 'id' | 'createdAt'>) => Promise<Review>;
  updateReview: (id: string, updates: Partial<Review>) => Promise<Review>;
  deleteReview: (id: string) => Promise<void>;
  
  // Order actions
  fetchOrders: () => Promise<void>;
  fetchOrdersByUser: (userId: string) => Promise<Order[]>;
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Order>;
  updateOrder: (id: string, updates: Partial<Order>) => Promise<Order>;
  deleteOrder: (id: string) => Promise<void>;
  
  // Utility functions
  getProductWithRelations: (id: string) => Product | null;
  getCategoryWithProducts: (id: string) => (Category & { products: Product[] }) | null;
  getOfferWithProducts: (id: string) => (Offer & { products: Product[] }) | null;
}

// Create context
const DataContext = createContext<DataContextType | undefined>(undefined);

// Provider component
interface DataProviderProps {
  children: ReactNode;
}

export function DataProvider({ children }: DataProviderProps) {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  // Initialize data on mount
  useEffect(() => {
    initializeData();
    fetchProducts();
    fetchCategories();
    fetchOffers();
    fetchOrders();
  }, []);

  // Product actions
  const fetchProducts = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: { key: 'products', value: true } });
      dispatch({ type: 'SET_ERROR', payload: { key: 'products', value: null } });
      
      const products = await productAPI.getAll();
      dispatch({ type: 'SET_PRODUCTS', payload: products });
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: { key: 'products', value: error instanceof Error ? error.message : 'Failed to fetch products' } 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { key: 'products', value: false } });
    }
  };

  const fetchProductById = async (id: string): Promise<Product | null> => {
    try {
      return await productAPI.getById(id);
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  };

  const createProduct = async (product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> => {
    try {
      const newProduct = await productAPI.create(product);
      dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
      return newProduct;
    } catch (error) {
      throw error;
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>): Promise<Product> => {
    try {
      const updatedProduct = await productAPI.update(id, updates);
      dispatch({ type: 'UPDATE_PRODUCT', payload: { id, updates } });
      return updatedProduct;
    } catch (error) {
      throw error;
    }
  };

  const deleteProduct = async (id: string): Promise<void> => {
    try {
      await productAPI.delete(id);
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    } catch (error) {
      throw error;
    }
  };

  const searchProducts = async (query: string): Promise<Product[]> => {
    try {
      return await productAPI.search(query);
    } catch (error) {
      console.error('Error searching products:', error);
      return [];
    }
  };

  const getProductsByCategory = async (categoryId: string): Promise<Product[]> => {
    try {
      return await productAPI.getByCategory(categoryId);
    } catch (error) {
      console.error('Error fetching products by category:', error);
      return [];
    }
  };

  // Category actions
  const fetchCategories = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: { key: 'categories', value: true } });
      dispatch({ type: 'SET_ERROR', payload: { key: 'categories', value: null } });
      
      const categories = await categoryAPI.getAll();
      dispatch({ type: 'SET_CATEGORIES', payload: categories });
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: { key: 'categories', value: error instanceof Error ? error.message : 'Failed to fetch categories' } 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { key: 'categories', value: false } });
    }
  };

  const fetchCategoryById = async (id: string): Promise<Category | null> => {
    try {
      return await categoryAPI.getById(id);
    } catch (error) {
      console.error('Error fetching category:', error);
      return null;
    }
  };

  const createCategory = async (category: Omit<Category, 'id' | 'createdAt'>): Promise<Category> => {
    try {
      const newCategory = await categoryAPI.create(category);
      dispatch({ type: 'ADD_CATEGORY', payload: newCategory });
      return newCategory;
    } catch (error) {
      throw error;
    }
  };

  const updateCategory = async (id: string, updates: Partial<Category>): Promise<Category> => {
    try {
      const updatedCategory = await categoryAPI.update(id, updates);
      dispatch({ type: 'UPDATE_CATEGORY', payload: { id, updates } });
      return updatedCategory;
    } catch (error) {
      throw error;
    }
  };

  const deleteCategory = async (id: string): Promise<void> => {
    try {
      await categoryAPI.delete(id);
      dispatch({ type: 'DELETE_CATEGORY', payload: id });
    } catch (error) {
      throw error;
    }
  };

  // Offer actions
  const fetchOffers = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: { key: 'offers', value: true } });
      dispatch({ type: 'SET_ERROR', payload: { key: 'offers', value: null } });
      
      const offers = await offerAPI.getAll();
      dispatch({ type: 'SET_OFFERS', payload: offers });
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: { key: 'offers', value: error instanceof Error ? error.message : 'Failed to fetch offers' } 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { key: 'offers', value: false } });
    }
  };

  const fetchActiveOffers = async (): Promise<Offer[]> => {
    try {
      return await offerAPI.getActive();
    } catch (error) {
      console.error('Error fetching active offers:', error);
      return [];
    }
  };

  const createOffer = async (offer: Omit<Offer, 'id' | 'createdAt'>): Promise<Offer> => {
    try {
      const newOffer = await offerAPI.create(offer);
      dispatch({ type: 'ADD_OFFER', payload: newOffer });
      return newOffer;
    } catch (error) {
      throw error;
    }
  };

  const updateOffer = async (id: string, updates: Partial<Offer>): Promise<Offer> => {
    try {
      const updatedOffer = await offerAPI.update(id, updates);
      dispatch({ type: 'UPDATE_OFFER', payload: { id, updates } });
      return updatedOffer;
    } catch (error) {
      throw error;
    }
  };

  const deleteOffer = async (id: string): Promise<void> => {
    try {
      await offerAPI.delete(id);
      dispatch({ type: 'DELETE_OFFER', payload: id });
    } catch (error) {
      throw error;
    }
  };

  // Review actions
  const fetchReviewsByProduct = async (productId: string): Promise<Review[]> => {
    try {
      return await reviewAPI.getByProduct(productId);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      return [];
    }
  };

  const createReview = async (review: Omit<Review, 'id' | 'createdAt'>): Promise<Review> => {
    try {
      const newReview = await reviewAPI.create(review);
      dispatch({ type: 'ADD_REVIEW', payload: newReview });
      return newReview;
    } catch (error) {
      throw error;
    }
  };

  const updateReview = async (id: string, updates: Partial<Review>): Promise<Review> => {
    try {
      const updatedReview = await reviewAPI.update(id, updates);
      dispatch({ type: 'UPDATE_REVIEW', payload: { id, updates } });
      return updatedReview;
    } catch (error) {
      throw error;
    }
  };

  const deleteReview = async (id: string): Promise<void> => {
    try {
      await reviewAPI.delete(id);
      dispatch({ type: 'DELETE_REVIEW', payload: id });
    } catch (error) {
      throw error;
    }
  };

  // Order actions
  const fetchOrders = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: { key: 'orders', value: true } });
      dispatch({ type: 'SET_ERROR', payload: { key: 'orders', value: null } });
      
      const orders = await orderAPI.getAll();
      dispatch({ type: 'SET_ORDERS', payload: orders });
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: { key: 'orders', value: error instanceof Error ? error.message : 'Failed to fetch orders' } 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: { key: 'orders', value: false } });
    }
  };

  const fetchOrdersByUser = async (userId: string): Promise<Order[]> => {
    try {
      return await orderAPI.getByUser(userId);
    } catch (error) {
      console.error('Error fetching user orders:', error);
      return [];
    }
  };

  const createOrder = async (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> => {
    try {
      const newOrder = await orderAPI.create(order);
      dispatch({ type: 'ADD_ORDER', payload: newOrder });
      return newOrder;
    } catch (error) {
      throw error;
    }
  };

  const updateOrder = async (id: string, updates: Partial<Order>): Promise<Order> => {
    try {
      const updatedOrder = await orderAPI.update(id, updates);
      dispatch({ type: 'UPDATE_ORDER', payload: { id, updates } });
      return updatedOrder;
    } catch (error) {
      throw error;
    }
  };

  const deleteOrder = async (id: string): Promise<void> => {
    try {
      await orderAPI.delete(id);
      dispatch({ type: 'DELETE_ORDER', payload: id });
    } catch (error) {
      throw error;
    }
  };

  // Utility functions
  const getProductWithRelations = (id: string): Product | null => {
    const product = state.products.find(p => p.id === id);
    if (!product) return null;

    const category = state.categories.find(c => c.id === product.categoryId);
    const offer = state.offers.find(o => o.id === product.offerId);

    return {
      ...product,
      category,
      offer,
    };
  };

  const getCategoryWithProducts = (id: string): (Category & { products: Product[] }) | null => {
    const category = state.categories.find(c => c.id === id);
    if (!category) return null;

    const products = state.products.filter(p => p.categoryId === id);
    return { ...category, products };
  };

  const getOfferWithProducts = (id: string): (Offer & { products: Product[] }) | null => {
    const offer = state.offers.find(o => o.id === id);
    if (!offer) return null;

    const products = state.products.filter(p => p.offerId === id);
    return { ...offer, products };
  };

  const contextValue: DataContextType = {
    ...state,
    fetchProducts,
    fetchProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    getProductsByCategory,
    fetchCategories,
    fetchCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    fetchOffers,
    fetchActiveOffers,
    createOffer,
    updateOffer,
    deleteOffer,
    fetchReviewsByProduct,
    createReview,
    updateReview,
    deleteReview,
    fetchOrders,
    fetchOrdersByUser,
    createOrder,
    updateOrder,
    deleteOrder,
    getProductWithRelations,
    getCategoryWithProducts,
    getOfferWithProducts,
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
}

// Hook to use the data context
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
