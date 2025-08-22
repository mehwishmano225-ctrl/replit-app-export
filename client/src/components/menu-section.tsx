import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { MenuItem, CartItem } from "@shared/schema";

interface MenuSectionProps {
  menuItems: MenuItem[];
  onAddToCart: (item: Omit<CartItem, "quantity">) => void;
}

const categories = [
  { id: 'all', name: 'All Items' },
  { id: 'appetizers', name: 'Appetizers' },
  { id: 'mains', name: 'Main Courses' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'beverages', name: 'Beverages' }
];

export function MenuSection({ menuItems, onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleAddToCart = (item: MenuItem) => {
    onAddToCart({
      id: item.id,
      name: item.name,
      price: parseFloat(item.price),
      image: item.image
    });
  };

  return (
    <section id="menu" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-neutral mb-4">Our Menu</h3>
          <p className="text-gray-600 text-lg">Explore our wide variety of delicious dishes</p>
        </div>
        
        {/* Menu Categories */}
        <div className="flex flex-wrap justify-center mb-8 space-x-4">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold mb-2 transition-colors ${
                activeCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral hover:bg-primary hover:text-white'
              }`}
              data-testid={`button-category-${category.id}`}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-40 object-cover"
                data-testid={`img-menu-${item.id}`}
              />
              <CardContent className="p-4">
                <h4 className="text-lg font-semibold text-neutral mb-2" data-testid={`text-menu-name-${item.id}`}>
                  {item.name}
                </h4>
                <p className="text-gray-600 text-sm mb-3" data-testid={`text-menu-description-${item.id}`}>
                  {item.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary" data-testid={`text-menu-price-${item.id}`}>
                    ${item.price}
                  </span>
                  <Button 
                    onClick={() => handleAddToCart(item)}
                    className="bg-primary text-white px-3 py-2 rounded-full text-sm hover:bg-orange-600 transition-colors"
                    data-testid={`button-menu-add-${item.id}`}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
