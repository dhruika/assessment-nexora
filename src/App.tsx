import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";
import { api } from "./services/api";

const queryClient = new QueryClient();

const App = () => {
  const [cartItemCount, setCartItemCount] = useState(0);

  const updateCartCount = async () => {
    try {
      const cartItems = await api.getCart();
      setCartItemCount(cartItems.reduce((sum, item) => sum + item.qty, 0));
    } catch (error) {
      console.error("Failed to update cart count:", error);
    }
  };

  useEffect(() => {
    updateCartCount();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Navbar cartItemCount={cartItemCount} />
            <Routes>
              <Route path="/" element={<Products onCartUpdate={updateCartCount} />} />
              <Route path="/cart" element={<Cart onCartUpdate={updateCartCount} />} />
              <Route path="/checkout" element={<Checkout onCartUpdate={updateCartCount} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
