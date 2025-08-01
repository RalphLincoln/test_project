import { useState, useCallback } from 'react';
import { MediaSpace } from '../components/MediaDetailModal';

export interface CartItem {
  id: string;
  media: MediaSpace;
  duration: number;
  price: number;
  impressions: number;
}

export function useBookingCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = useCallback((media: any, duration: number = 1) => {
    // Ensure media is properly structured
    if (!media || typeof media !== 'object') {
      console.error('Invalid media object passed to addToCart:', media);
      return '';
    }

    const basePrice = Number(media.price) || 0;
    const totalPrice = basePrice * duration;
    const estimatedImpressions = (Number(media.impressions) || 0) * duration;

    // Ensure media object has all required string properties
    const normalizedMedia: MediaSpace = {
      id: String(media.id || `media-${Date.now()}`),
      name: String(media.name || 'Unknown Media'),
      location: String(media.location || 'Unknown Location'),
      image: String(media.image || ''),
      type: (media.type === 'static' || media.type === 'digital') ? media.type : 'static',
      available: Boolean(media.available !== false),
      price: Number(media.price) || 0,
      priceUnit: (media.priceUnit === 'month' || media.priceUnit === 'week') ? media.priceUnit : 'month',
      impressions: Number(media.impressions) || 0,
      viewers: Number(media.viewers) || 0,
      boardStats: media.boardStats || {
        orientation: 'Landscape',
        facingRead: 'North',
        latitude: 0,
        longitude: 0,
        dimensions: 'Unknown',
        creativeSize: 'Unknown'
      },
      reservationExpiry: media.reservationExpiry,
      bookedBy: media.bookedBy
    };

    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      media: normalizedMedia,
      duration: Number(duration) || 1,
      price: totalPrice,
      impressions: estimatedImpressions
    };

    setCartItems(prev => {
      // Check if media space is already in cart
      const existingIndex = prev.findIndex(item => item.media.id === normalizedMedia.id);
      
      if (existingIndex >= 0) {
        // Update existing item
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          duration: duration,
          price: totalPrice,
          impressions: estimatedImpressions
        };
        return updated;
      } else {
        // Add new item
        return [...prev, newItem];
      }
    });

    return newItem.id;
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, newDuration: number) => {
    if (newDuration <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const basePrice = Number(item.media.price) || 0;
        const totalPrice = basePrice * newDuration;
        const estimatedImpressions = (Number(item.media.impressions) || 0) * newDuration;
        
        return {
          ...item,
          duration: newDuration,
          price: totalPrice,
          impressions: estimatedImpressions
        };
      }
      return item;
    }));
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const openCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const toggleCart = useCallback(() => {
    setIsCartOpen(prev => !prev);
  }, []);

  const getCartTotal = useCallback(() => {
    return cartItems.reduce((total, item) => total + (Number(item.price) || 0), 0);
  }, [cartItems]);

  const getCartItemCount = useCallback(() => {
    return cartItems.length;
  }, [cartItems]);

  const getCartTotalImpressions = useCallback(() => {
    return cartItems.reduce((total, item) => total + (Number(item.impressions) || 0), 0);
  }, [cartItems]);

  const isInCart = useCallback((mediaId: string) => {
    return cartItems.some(item => item.media.id === mediaId);
  }, [cartItems]);

  const getCartItemByMediaId = useCallback((mediaId: string) => {
    return cartItems.find(item => item.media.id === mediaId);
  }, [cartItems]);

  return {
    // State
    cartItems,
    isCartOpen,
    
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
    
    // Computed values
    getCartTotal,
    getCartItemCount,
    getCartTotalImpressions,
    isInCart,
    getCartItemByMediaId
  };
}