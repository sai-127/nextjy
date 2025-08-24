import { useQuery } from "@tanstack/react-query";
import ProductCard from "./product-card";
import { Product } from "@shared/schema";
import { SearchFilters } from "@/types";

interface ProductGridProps {
  filters?: SearchFilters;
  showBestSellerBadge?: boolean;
  title?: string;
}

export default function ProductGrid({ filters = {}, showBestSellerBadge = false, title }: ProductGridProps) {
  const queryParams = new URLSearchParams();
  
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams.append(key, value.toString());
    }
  });

  const { data: products = [], isLoading, error } = useQuery<Product[]>({
    queryKey: ["/api/products", queryParams.toString()],
    queryFn: async () => {
      const response = await fetch(`/api/products?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-card-bg rounded-xl h-96 animate-pulse" data-testid={`product-skeleton-${i}`} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 mb-4">Failed to load products</p>
        <button 
          onClick={() => window.location.reload()} 
          className="text-electric-orange hover:underline"
          data-testid="retry-button"
        >
          Try again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg" data-testid="no-products-message">
          No products found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div>
      {title && (
        <h2 className="font-heading text-5xl text-center mb-12 text-white" data-testid="product-grid-title">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="product-grid">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            showBestSellerBadge={showBestSellerBadge}
          />
        ))}
      </div>
    </div>
  );
}
