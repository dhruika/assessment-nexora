export interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  description?: string;
}

export interface CartItem {
  id?: number;
  productId: number;
  name: string;
  price: number;
  qty: number;
  image?: string;
}

export interface CheckoutData {
  name: string;
  email: string;
  items: CartItem[];
  total: number;
  timestamp: string;
}

const BASE_URL = "http://localhost:5000/api";

export const api = {
  // GET /api/products
  getProducts: async (): Promise<Product[]> => {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  },

  // GET /api/cart
  getCart: async (): Promise<CartItem[]> => {
    const res = await fetch(`${BASE_URL}/cart`);
    if (!res.ok) throw new Error("Failed to fetch cart");
    return res.json();
  },

  // POST /api/cart
  addToCart: async (productId: number): Promise<CartItem[]> => {
    const res = await fetch(`${BASE_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    if (!res.ok) throw new Error("Failed to add to cart");
    return res.json();
  },

  // DELETE /api/cart/:id
  removeFromCart: async (productId: number): Promise<CartItem[]> => {
    const res = await fetch(`${BASE_URL}/cart/${productId}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to remove from cart");
    return res.json();
  },

  // POST /api/checkout
  checkout: async (data: { name: string; email: string }): Promise<CheckoutData> => {
    const res = await fetch(`${BASE_URL}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Checkout failed");
    return res.json();
  },
};
