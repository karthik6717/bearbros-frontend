import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product } from '@/data/products';
import * as cartService from "@/services/cartService";
import { useEffect } from "react";

export interface CartItem {
  id: string;
  product: Product;
  size: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

type CartAction =
  | { type: 'ADD_TO_CART'; payload: { product: Product; size: string; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' };

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, size, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id && item.size === size
      );

      let newItems;
      if (existingItemIndex > -1) {
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${size}`,
          product,
          size,
          quantity,
        };
        newItems = [...state.items, newItem];
      }

      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return { items: newItems, total, itemCount };
    }

    case 'REMOVE_FROM_CART': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return { items: newItems, total, itemCount };
    }

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_FROM_CART', payload: id });
      }

      const newItems = state.items.map(item =>
        item.id === id ? { ...item, quantity } : item
      );
      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return { items: newItems, total, itemCount };
    }

    case 'CLEAR_CART':
      return { items: [], total: 0, itemCount: 0 };

    default:
      return state;
  }
};

interface CartContextType {
  state: CartState;
  addToCart: (product: Product, size: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    itemCount: 0,
  });

  // Fetch cart from backend on mount
  useEffect(() => {
    const fetchCart = async () => {
      const res = await cartService.getCart();
      console.log('Cart backend response:', res.data);
      dispatch({ type: "CLEAR_CART" });
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        const items = res.data.map((item: any) => ({
          id: String(item.id),
          product: item.product,
          size: item.size || "",
          quantity: item.quantity,
        }));
        items.forEach((item: any) => {
          dispatch({ type: "ADD_TO_CART", payload: { product: item.product, size: item.size, quantity: item.quantity } });
        });
      }
    };
    fetchCart();
  }, []);

  const addToCart = async (product: Product, size: string, quantity: number) => {
    await cartService.addToCart(Number(product.id), quantity);
    const res = await cartService.getCart();
    console.log('Cart backend response:', res.data);
    dispatch({ type: "CLEAR_CART" });
    if (res.success && Array.isArray(res.data) && res.data.length > 0) {
      const items = res.data.map((item: any) => ({
        id: String(item.id),
        product: item.product,
        size: item.size || "",
        quantity: item.quantity,
      }));
      items.forEach((item: any) => {
        dispatch({ type: "ADD_TO_CART", payload: { product: item.product, size: item.size, quantity: item.quantity } });
      });
    }
  };

  const removeFromCart = async (id: string) => {
    await cartService.removeFromCart(Number(id));
    dispatch({ type: "CLEAR_CART" });
    const res = await cartService.getCart();
    console.log('Cart backend response:', res.data);
    if (res.success && Array.isArray(res.data) && res.data.length > 0) {
      const items = res.data.map((item: any) => ({
        id: String(item.id),
        product: item.product,
        size: item.size || "",
        quantity: item.quantity,
      }));
      items.forEach((item: any) => {
        dispatch({ type: "ADD_TO_CART", payload: { product: item.product, size: item.size, quantity: item.quantity } });
      });
    }
  };

  const updateQuantity = async (id: string, quantity: number) => {
    await cartService.updateCartItem(Number(id), quantity);
    const res = await cartService.getCart();
    console.log('Cart backend response:', res.data);
    dispatch({ type: "CLEAR_CART" });
    if (res.success && Array.isArray(res.data) && res.data.length > 0) {
      const items = res.data.map((item: any) => ({
        id: String(item.id),
        product: item.product,
        size: item.size || "",
        quantity: item.quantity,
      }));
      items.forEach((item: any) => {
        dispatch({ type: "ADD_TO_CART", payload: { product: item.product, size: item.size, quantity: item.quantity } });
      });
    }
  };

  const clearCart = async () => {
    await cartService.clearCart();
    dispatch({ type: "CLEAR_CART" });
    // Optionally re-fetch, but not needed if backend is correct
  };

  return (
    <CartContext.Provider value={{ state, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};