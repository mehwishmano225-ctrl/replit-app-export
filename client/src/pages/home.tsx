import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { FeaturedDishes } from "@/components/featured-dishes";
import { MenuSection } from "@/components/menu-section";
import { CartSidebar } from "@/components/cart-sidebar";
import { CheckoutModal } from "@/components/checkout-modal";
import { Footer } from "@/components/footer";
import { useCart } from "@/hooks/use-cart";
import { MenuItem } from "@shared/schema";

export default function Home() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  const {
    cartItems,
    cartTotal,
    totalItems,
    isCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleCart,
    setIsCartOpen
  } = useCart();

  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu'],
  });

  // Get featured items (first 3 items for display)
  const featuredItems = menuItems.slice(0, 3);

  const handleOrderNowClick = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
    setIsCartOpen(false);
  };

  const handleOrderSuccess = () => {
    setIsCheckoutOpen(false);
    clearCart();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading delicious food...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header totalItems={totalItems} onCartToggle={toggleCart} />
      <Hero onOrderNowClick={handleOrderNowClick} />
      <FeaturedDishes featuredItems={featuredItems} onAddToCart={addToCart} />
      <MenuSection menuItems={menuItems} onAddToCart={addToCart} />
      <Footer />
      
      <CartSidebar
        isOpen={isCartOpen}
        cartItems={cartItems}
        cartTotal={cartTotal}
        onClose={toggleCart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        cartItems={cartItems}
        cartTotal={cartTotal}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
}
