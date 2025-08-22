import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";
import { CartItem, InsertOrder } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CheckoutModalProps {
  isOpen: boolean;
  cartItems: CartItem[];
  cartTotal: number;
  onClose: () => void;
  onOrderSuccess: () => void;
}

export function CheckoutModal({ isOpen, cartItems, cartTotal, onClose, onOrderSuccess }: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    phoneNumber: "",
    deliveryAddress: "",
    paymentMethod: "",
    specialInstructions: ""
  });

  const { toast } = useToast();

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: InsertOrder) => {
      const response = await apiRequest("POST", "/api/orders", orderData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Order placed successfully!",
        description: "Thank you for your order. We'll deliver it soon!",
      });
      onOrderSuccess();
      setFormData({
        customerName: "",
        phoneNumber: "",
        deliveryAddress: "",
        paymentMethod: "",
        specialInstructions: ""
      });
    },
    onError: () => {
      toast({
        title: "Order failed",
        description: "There was an error placing your order. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.customerName || !formData.phoneNumber || !formData.deliveryAddress || !formData.paymentMethod) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const orderData: InsertOrder = {
      customerName: formData.customerName,
      phoneNumber: formData.phoneNumber,
      deliveryAddress: formData.deliveryAddress,
      paymentMethod: formData.paymentMethod,
      specialInstructions: formData.specialInstructions,
      items: JSON.stringify(cartItems),
      total: cartTotal
    };

    createOrderMutation.mutate(orderData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-testid="checkout-modal">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-neutral">Checkout</h3>
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            data-testid="button-close-checkout"
          >
            <X className="w-5 h-5 text-gray-500 hover:text-neutral" />
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="customerName" className="block text-sm font-medium text-neutral mb-2">
              Full Name
            </Label>
            <Input
              id="customerName"
              type="text"
              required
              value={formData.customerName}
              onChange={(e) => handleInputChange("customerName", e.target.value)}
              placeholder="Enter your full name"
              data-testid="input-customer-name"
            />
          </div>
          
          <div>
            <Label htmlFor="phoneNumber" className="block text-sm font-medium text-neutral mb-2">
              Phone Number
            </Label>
            <Input
              id="phoneNumber"
              type="tel"
              required
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
              placeholder="Enter your phone number"
              data-testid="input-phone"
            />
          </div>
          
          <div>
            <Label htmlFor="deliveryAddress" className="block text-sm font-medium text-neutral mb-2">
              Delivery Address
            </Label>
            <Textarea
              id="deliveryAddress"
              required
              value={formData.deliveryAddress}
              onChange={(e) => handleInputChange("deliveryAddress", e.target.value)}
              placeholder="Enter your delivery address"
              rows={3}
              data-testid="input-address"
            />
          </div>
          
          <div>
            <Label htmlFor="paymentMethod" className="block text-sm font-medium text-neutral mb-2">
              Payment Method
            </Label>
            <Select 
              value={formData.paymentMethod} 
              onValueChange={(value) => handleInputChange("paymentMethod", value)}
            >
              <SelectTrigger data-testid="select-payment">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash on Delivery</SelectItem>
                <SelectItem value="card">Credit/Debit Card</SelectItem>
                <SelectItem value="digital">Digital Wallet</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="specialInstructions" className="block text-sm font-medium text-neutral mb-2">
              Special Instructions (Optional)
            </Label>
            <Textarea
              id="specialInstructions"
              value={formData.specialInstructions}
              onChange={(e) => handleInputChange("specialInstructions", e.target.value)}
              placeholder="Any special instructions for your order"
              rows={2}
              data-testid="input-instructions"
            />
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-neutral mb-2">Order Summary</h4>
            <div className="text-sm text-gray-600 space-y-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-1" data-testid={`summary-item-${item.id}`}>
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between font-semibold text-lg">
                <span>Total:</span>
                <span data-testid="text-checkout-total">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          <Button 
            type="submit" 
            disabled={createOrderMutation.isPending}
            className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors mt-6"
            data-testid="button-place-order"
          >
            {createOrderMutation.isPending ? "Placing Order..." : "Place Order"}
          </Button>
        </form>
      </div>
    </div>
  );
}
