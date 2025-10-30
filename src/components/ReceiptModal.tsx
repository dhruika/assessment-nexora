import { CheckoutData } from "@/services/api";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface ReceiptModalProps {
  data: CheckoutData;
  onClose: () => void;
}

const ReceiptModal = ({ data, onClose }: ReceiptModalProps) => {
  const date = new Date(data.timestamp);
  const formattedDate = date.toLocaleDateString();
  const formattedTime = date.toLocaleTimeString();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="bg-card rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 slide-in-from-bottom-4">
        <div className="p-6">
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Order Confirmed!</h2>
            <p className="text-muted-foreground text-center">
              Thank you for your purchase, {data.name}
            </p>
          </div>

          <div className="bg-muted rounded-lg p-4 mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Order Date:</span>
              <span className="font-medium">{formattedDate}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Time:</span>
              <span className="font-medium">{formattedTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Email:</span>
              <span className="font-medium">{data.email}</span>
            </div>
          </div>

          <div className="border-t border-border pt-4 mb-4">
            <h3 className="font-semibold mb-3">Order Items:</h3>
            <div className="space-y-2">
              {data.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} <span className="text-muted-foreground">x{item.qty}</span>
                  </span>
                  <span className="font-medium">₹{(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-primary">
                ₹{data.total.toFixed(2)}
              </span>
            </div>
          </div>

          <Button onClick={onClose} className="w-full">
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
