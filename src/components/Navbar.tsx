import { Link } from "react-router-dom";
import { ShoppingCart, Store } from "lucide-react";

interface NavbarProps {
  cartItemCount: number;
}

const Navbar = ({ cartItemCount }: NavbarProps) => {
  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/src/assets/Nexo.png"
              alt="NexoMart Logo"
              className="w-20 h-20 object-contain"
            />
            <span className="text-xl font-bold text-foreground hover:text-primary transition-colors">
              NexoMart
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Products
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-in zoom-in-50">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
