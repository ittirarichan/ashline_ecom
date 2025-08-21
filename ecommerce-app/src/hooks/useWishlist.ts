import { useState, useEffect, useCallback } from 'react';
import type { WishlistItem, Product } from '../types';
import { wishlistAPI } from '../services/api';

interface UseWishlistReturn {
  items: WishlistItem[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
}

export function useWishlist(): UseWishlistReturn {
  const [items, setItems] = useState<WishlistItem[]>([]);

  // Load wishlist from storage on mount
  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = useCallback(() => {
    const wishlistItems = wishlistAPI.getItems();
    setItems(wishlistItems);
  }, []);

  const addToWishlist = useCallback((product: Product) => {
    const wishlistItem: WishlistItem = {
      productId: product.id,
      product,
      addedAt: new Date().toISOString(),
    };

    wishlistAPI.addItem(wishlistItem);
    loadWishlist();
  }, [loadWishlist]);

  const removeFromWishlist = useCallback((productId: string) => {
    wishlistAPI.removeItem(productId);
    loadWishlist();
  }, [loadWishlist]);

  const clearWishlist = useCallback(() => {
    wishlistAPI.clear();
    loadWishlist();
  }, [loadWishlist]);

  const isInWishlist = useCallback((productId: string): boolean => {
    return wishlistAPI.isInWishlist(productId);
  }, []);

  const toggleWishlist = useCallback((product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }, [isInWishlist, addToWishlist, removeFromWishlist]);

  return {
    items,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    toggleWishlist,
  };
}
