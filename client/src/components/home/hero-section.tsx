import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `linear-gradient(rgba(26, 26, 26, 0.6), rgba(26, 26, 26, 0.6)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="font-heading text-6xl md:text-8xl mb-6 text-white leading-tight" data-testid="hero-title">
          UNLOCK YOUR <span className="text-electric-orange">NEXT LEVEL</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto" data-testid="hero-subtitle">
          100% Authentic Supplements. Delivered Same-Day in Ahmedabad.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products">
            <Button 
              className="bg-electric-orange hover:bg-light-orange text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
              data-testid="hero-shop-now-button"
            >
              SHOP NOW
            </Button>
          </Link>
          <Link href="/about">
            <Button 
              variant="outline"
              className="border-2 border-electric-orange text-electric-orange hover:bg-electric-orange hover:text-white font-bold py-4 px-8 rounded-lg text-lg transition-all"
              data-testid="hero-learn-more-button"
            >
              LEARN MORE
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
