import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onOrderNowClick: () => void;
}

export function Hero({ onOrderNowClick }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-r from-primary to-orange-600 text-white">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Delicious Food<br />Delivered Fast
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Fresh, hot meals from your favorite restaurants delivered to your doorstep
          </p>
          <Button 
            onClick={onOrderNowClick}
            className="bg-white text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
            data-testid="button-order-now"
          >
            Order Now <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
