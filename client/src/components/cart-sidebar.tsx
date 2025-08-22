import { Button } from "@/components/ui/button";
import { X, ShoppingCart, Plus, Minus, Trash2 } from "lucide-react";
import { CartItem } from "@shared/schema";

interface CartSidebarProps {
  isOpen: boolean;
  cartItems: CartItem[];
  cartTotal: number;
  onClose: () => void;
  onUpdateQuantity: (id: string, change: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function CartSidebar({
  isOpen,
  cartItems,
  cartTotal,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartSidebarProps) {
  return (
    <div 
      className={`fixed inset-y-0 right-0 w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      data-testid="cart-sidebar"
    >
      <div className="h-full flex flex-col">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-neutral">Your Order</h3>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              data-testid="button-close-cart"
            >
              <X className="w-5 h-5 text-gray-500 hover:text-neutral" />
            </Button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-gray-500 text-center py-8" data-testid="empty-cart">
                <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p>Your cart is empty</p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg"
                  data-testid={`cart-item-${item.id}`}
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-16 h-16 object-cover rounded-lg"
                    data-testid={`img-cart-${item.id}`}
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral" data-testid={`text-cart-name-${item.id}`}>
                      {item.name}
                    </h4>
                    <p className="text-primary font-bold" data-testid={`text-cart-price-${item.id}`}>
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      variant="ghost"
                      size="sm"
                      className="bg-gray-200 text-neutral w-8 h-8 rounded-full hover:bg-gray-300"
                      data-testid={`button-decrease-${item.id}`}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="font-semibold" data-testid={`text-quantity-${item.id}`}>
                      {item.quantity}
                    </span>
                    <Button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      variant="ghost"
                      size="sm"
                      className="bg-gray-200 text-neutral w-8 h-8 rounded-full hover:bg-gray-300"
                      data-testid={`button-increase-${item.id}`}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  <Button
                    onClick={() => onRemoveItem(item.id)}
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700"
                    data-testid={`button-remove-${item.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
        
        <div className="border-t p-6">
          <div className="space-y-4">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total:</span>
              <span data-testid="text-cart-total">${cartTotal.toFixed(2)}</span>
            </div>
            <Button 
              onClick={onCheckout}
              disabled={cartItems.length === 0}
              className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50"
              data-testid="button-checkout"
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
