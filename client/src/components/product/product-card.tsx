import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useCart } from "@/lib/cart";
import { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  showBestSellerBadge?: boolean;
}

export default function ProductCard({ product, showBestSellerBadge = false }: ProductCardProps) {
  const { addToCart, isAddingToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ productId: product.id, quantity: 1 });
  };

  const originalPrice = parseFloat(product.price);
  const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
  const displayPrice = salePrice || originalPrice;
  const rating = parseFloat(product.rating || "0");

  return (
    <div className="bg-card-bg rounded-xl overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-300" data-testid={`product-card-${product.id}`}>
      <Link href={`/product/${product.slug}`}>
        <div className="relative">
          {(showBestSellerBadge && product.isBestSeller) && (
            <Badge 
              className="absolute top-4 left-4 bg-electric-orange text-white z-10"
              data-testid={`best-seller-badge-${product.id}`}
            >
              BEST SELLER
            </Badge>
          )}
          {product.isFeatured && (
            <Badge 
              className="absolute top-4 right-4 bg-blue-600 text-white z-10"
              data-testid={`featured-badge-${product.id}`}
            >
              FEATURED
            </Badge>
          )}
          <img 
            src={product.imageUrl || "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"} 
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
            data-testid={`product-image-${product.id}`}
          />
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-semibold text-lg mb-2 group-hover:text-electric-orange transition-colors" data-testid={`product-name-${product.id}`}>
            {product.name}
          </h3>
        </Link>
        
        {product.brand && (
          <p className="text-gray-400 text-sm mb-2" data-testid={`product-brand-${product.id}`}>
            {product.brand}
          </p>
        )}
        
        {rating > 0 && (
          <div className="flex items-center mb-2">
            <div className="flex text-yellow-400 text-sm">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-current' : ''}`}
                />
              ))}
            </div>
            <span className="text-gray-400 text-sm ml-2" data-testid={`product-reviews-${product.id}`}>
              ({product.reviewCount} reviews)
            </span>
          </div>
        )}
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-electric-orange" data-testid={`product-price-${product.id}`}>
              ₹{displayPrice.toLocaleString()}
            </span>
            {salePrice && (
              <span className="text-sm text-gray-400 line-through" data-testid={`product-original-price-${product.id}`}>
                ₹{originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
        
        <Button 
          className="w-full bg-electric-orange hover:bg-light-orange text-white font-bold py-3 rounded-lg transition-colors"
          onClick={handleAddToCart}
          disabled={isAddingToCart || product.stock === 0}
          data-testid={`add-to-cart-${product.id}`}
        >
          {product.stock === 0 ? (
            "OUT OF STOCK"
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              ADD TO CART
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
