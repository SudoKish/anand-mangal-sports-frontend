import React, { createContext, useContext, useState, useEffect } from 'react';
import { validateCoupon } from '../services/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('ams_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('ams_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const addToCart = (product, size = null, color = null, quantity = 1) => {
    const itemSize = size || (product.available_sizes && product.available_sizes[0]) || 'Standard';
    const itemColor = color || (product.colors && product.colors[0]) || 'Default';

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === itemSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: parseFloat(product.price),
            original_price: product.original_price ? parseFloat(product.original_price) : null,
            size: itemSize,
            color: itemColor,
            image: product.primary_image,
            category: product.category_name,
            quantity: quantity,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (id, size) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
  };

  const updateQuantity = (id, size, delta) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === id && item.size === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  const handleApplyCoupon = async (code) => {
    setCouponError('');
    setCouponSuccess('');
    try {
      const res = await validateCoupon(code);
      setCoupon(res);
      setCouponSuccess(`${res.code} Applied! (${res.percent}% OFF)`);
    } catch (err) {
      setCoupon(null);
      setCouponError(err.message || 'Invalid coupon code');
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponError('');
    setCouponSuccess('');
  };

  // Calculations
  const FREE_SHIPPING_THRESHOLD = 1999;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = coupon ? (subtotal * coupon.percent) / 100 : 0;
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 149;
  const total = Math.max(0, subtotal - discount + shippingFee);
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        discount,
        shippingFee,
        total,
        totalItemsCount,
        FREE_SHIPPING_THRESHOLD,
        coupon,
        couponError,
        couponSuccess,
        applyCoupon: handleApplyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
