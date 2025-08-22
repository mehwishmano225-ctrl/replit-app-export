import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MenuItem, CartItem } from "@shared/schema";

interface FeaturedDishesProps {
  featuredItems: MenuItem[];
  onAddToCart: (item: Omit<CartItem, "quantity">) => void;
}

export function FeaturedDishes({ featuredItems, onAddToCart }: FeaturedDishesProps) {
  const handleAddToCart = (item: MenuItem) => {
    onAddToCart({
      id: item.id,
      name: item.name,
      price: parseFloat(item.price),
      image: item.image
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-neutral mb-4">Featured Dishes</h3>
          <p className="text-gray-600 text-lg">Our most popular and delicious offerings</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <Card key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-48 object-cover"
                data-testid={`img-featured-${item.id}`}
              />
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-neutral mb-2" data-testid={`text-name-${item.id}`}>
                  {item.name}
                </h4>
                <p className="text-gray-600 mb-4" data-testid={`text-description-${item.id}`}>
                  {item.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary" data-testid={`text-price-${item.id}`}>
                    ${item.price}
                  </span>
                  <Button 
                    onClick={() => handleAddToCart(item)}
                    className="bg-primary text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors"
                    data-testid={`button-add-${item.id}`}
                  >
                    Add to Cart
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
