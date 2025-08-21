import { createContext, useContext, useState, useEffect } from 'react';
import { wishlistAPI } from '../services/api';
import type { Product, WishlistItem } from '../types';
import toast from 'react-hot-toast';

interface WishlistContextType {
  wishlistItems: WishlistItem[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  totalWishlistItems: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);

  useEffect(() => {
    setWishlistItems(wishlistAPI.getItems());
  }, []);

  const addToWishlist = (product: Product) => {
    const wishlistItem: WishlistItem = {
      productId: product.id,
      product,
      addedAt: new Date().toISOString(),
    };

    wishlistAPI.addItem(wishlistItem);
    setWishlistItems(wishlistAPI.getItems());
    toast.success('Added to wishlist!');
  };

  const removeFromWishlist = (productId: string) => {
    wishlistAPI.removeItem(productId);
    setWishlistItems(wishlistAPI.getItems());
    toast.success('Removed from wishlist!');
  };

  const isInWishlist = (productId: string) => {
    return wishlistAPI.isInWishlist(productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        totalWishlistItems: wishlistItems.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}

