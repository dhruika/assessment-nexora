import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "@/services/api";

interface CartItemCardProps {
  item: CartItem;
  onUpdateQty: (itemId: number, qty: number) => Promise<void>;
  onRemove: (itemId: number) => Promise<void>;
}

const CartItemCard = ({ item, onUpdateQty, onRemove }: CartItemCardProps) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleQtyChange = async (newQty: number) => {
    if (newQty < 1) return;
    setIsUpdating(true);
    try {
      await onUpdateQty(item.id, newQty);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    setIsUpdating(true);
    try {
      await onRemove(item.id);
    } finally {
      setIsUpdating(false);
    }
  };

  const itemTotal = item.price * item.qty;

  return (
    <div className="bg-card rounded-lg border border-border p-4 flex gap-4 hover:shadow-sm transition-shadow">
      <div className="w-24 h-24 bg-muted rounded-md flex-shrink-0 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-foreground">{item.name}</h3>
          <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
        </div>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQtyChange(item.qty - 1)}
              disabled={isUpdating || item.qty <= 1}
              className="h-8 w-8"
            >
              <Minus className="w-3 h-3" />
            </Button>
            
            <span className="w-12 text-center font-medium">{item.qty}</span>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQtyChange(item.qty + 1)}
              disabled={isUpdating}
              className="h-8 w-8"
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-foreground">
              ${itemTotal.toFixed(2)}
            </span>
            
            <Button
              variant="destructive"
              size="icon"
              onClick={handleRemove}
              disabled={isUpdating}
              className="h-8 w-8"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;
