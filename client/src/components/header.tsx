import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  totalItems: number;
  onCartToggle: () => void;
}

export function Header({ totalItems, onCartToggle }: HeaderProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">FoodHub</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('menu')} 
              className="text-neutral hover:text-primary transition-colors"
              data-testid="nav-menu"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-neutral hover:text-primary transition-colors"
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-neutral hover:text-primary transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </nav>
          <div className="flex items-center space-x-4">
            <Button 
              onClick={onCartToggle}
              className="relative bg-primary text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors"
              data-testid="button-cart-toggle"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              <span data-testid="text-cart-count">{totalItems}</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-neutral text-xs rounded-full h-6 w-6 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
