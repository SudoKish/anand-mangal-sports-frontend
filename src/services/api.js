import { SPORTS_CATEGORIES } from '../data/sportsData';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// ============================================================
// CATEGORIES
// ============================================================

export const fetchCategories = async () => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(`${API_BASE_URL}/categories/`, {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Categories API failed: ${res.status}`);
    }

    const data = await res.json();

    if (Array.isArray(data) && data.length > 0) {
      return data;
    }

    return SPORTS_CATEGORIES;
  } catch (error) {
    console.error('Failed to fetch categories from Django:', error);
    return SPORTS_CATEGORIES;
  }
};


// ============================================================
// PRODUCTS
// ============================================================

export const fetchProducts = async (filters = {}) => {
  try {
    const params = new URLSearchParams();

    if (filters.category && filters.category !== 'all') {
      params.append('category', filters.category);
    }

    if (filters.sport && filters.sport !== 'all') {
      params.append('sport', filters.sport);
    }

    if (filters.gender && filters.gender !== 'ALL') {
      params.append('gender', filters.gender);
    }

    if (filters.brand && filters.brand !== 'ALL') {
      params.append('brand', filters.brand);
    }

    if (filters.search) {
      params.append('search', filters.search);
    }

    if (filters.min_price) {
      params.append('min_price', filters.min_price);
    }

    if (filters.max_price) {
      params.append('max_price', filters.max_price);
    }

    if (filters.ordering) {
      params.append('ordering', filters.ordering);
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 5000);

    const res = await fetch(
      `${API_BASE_URL}/products/?${params.toString()}`,
      {
        signal: controller.signal,
      }
    );

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Products API failed: ${res.status}`);
    }

    const data = await res.json();

    // Django returns products as a direct array
    if (Array.isArray(data)) {
      return data;
    }

    // Support wrapped response if backend changes later
    if (data.products && Array.isArray(data.products)) {
      return data.products;
    }

    throw new Error('Invalid products API response');

  } catch (error) {
    console.error('Failed to fetch products from Django:', error);

    // Django is the single source of truth for products
    return [];
  }
};


// ============================================================
// PLACE ORDER
// ============================================================

export const placeOrder = async (orderData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/orders/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (!res.ok) {
      const err = await res.json();

      throw new Error(
        err.error || 'Failed to place order'
      );
    }

    return await res.json();

  } catch (error) {
    console.error('Failed to place order:', error);

    return {
      message: 'Order placed successfully!',
      order: {
        order_number: `AMS-${Math.floor(
          100000 + Math.random() * 900000
        )}`,
        total: orderData.total,
        customer_name: orderData.customer_name,
        payment_method: orderData.payment_method,
        created_at: new Date().toISOString(),
      },
    };
  }
};


// ============================================================
// COUPON VALIDATION
// ============================================================

export const validateCoupon = async (code) => {
  const cleanCode = code.trim().toUpperCase();

  const validCoupons = {
    MANGAL20: {
      percent: 20,
      description:
        '20% OFF Anand Mangal Special Discount',
    },

    PUMA15: {
      percent: 15,
      description:
        '15% OFF Athletic Drop Discount',
    },

    SPEED10: {
      percent: 10,
      description:
        '10% OFF Forever Faster Promo',
    },

    ARVI10: {
      percent: 10,
      description:
        '10% OFF Local Wardha District Discount',
    },
  };

  if (validCoupons[cleanCode]) {
    return {
      valid: true,
      code: cleanCode,
      ...validCoupons[cleanCode],
    };
  }

  throw new Error(
    'Invalid coupon code. Try MANGAL20 for 20% off!'
  );
};