import { useState, useEffect, useCallback } from 'react';
import type { CartItem, Product } from '../types';
import { cartAPI } from '../services/api';

interface UseCartReturn {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
}

export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  // Load cart from storage on mount
  useEffect(() => {
    loadCart();
  }, []);

  // Update totals when items change
  useEffect(() => {
    const { totalItems: newTotalItems, totalAmount: newTotalAmount } = cartAPI.getTotal();
    setTotalItems(newTotalItems);
    setTotalAmount(newTotalAmount);
  }, [items]);

  const loadCart = useCallback(() => {
    const cartItems = cartAPI.getItems();
    setItems(cartItems);
  }, []);

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    const cartItem: CartItem = {
      productId: product.id,
      product,
      quantity,
    };

    cartAPI.addItem(cartItem);
    loadCart();
  }, [loadCart]);

  const removeFromCart = useCallback((productId: string) => {
    cartAPI.removeItem(productId);
    loadCart();
  }, [loadCart]);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    cartAPI.updateQuantity(productId, quantity);
    loadCart();
  }, [loadCart]);

  const clearCart = useCallback(() => {
    cartAPI.clear();
    loadCart();
  }, [loadCart]);

  const isInCart = useCallback((productId: string): boolean => {
    return items.some(item => item.productId === productId);
  }, [items]);

  const getItemQuantity = useCallback((productId: string): number => {
    const item = items.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  }, [items]);

  return {
    items,
    totalItems,
    totalAmount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  };
}
