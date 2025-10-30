import { useState, useEffect } from "react";
import ProductCard from "@/components/ProductCard";
import { api, Product } from "@/services/api";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface ProductsProps {
  onCartUpdate: () => void;
}

const Products = ({ onCartUpdate }: ProductsProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      toast.error("Failed to load products");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async (productId: number) => {
    try {
      await api.addToCart(productId);
      toast.success("Added to cart!");
      onCartUpdate();
    } catch (error) {
      toast.error("Failed to add to cart");
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Our Products</h1>
        <p className="text-muted-foreground">Discover our amazing collection of tech products</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
