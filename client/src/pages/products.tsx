import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Filter, SlidersHorizontal } from "lucide-react";
import AnnouncementBar from "@/components/layout/announcement-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ProductCard from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Product, Category } from "@shared/schema";
import { SearchFilters } from "@/types";

export default function Products() {
  const [location] = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [priceRange, setPriceRange] = useState([0, 10000]);

  // Parse URL parameters
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1] || '');
    const newFilters: SearchFilters = {};
    
    if (params.get('search')) newFilters.search = params.get('search')!;
    if (params.get('categoryId')) newFilters.categoryId = parseInt(params.get('categoryId')!);
    if (params.get('goal')) newFilters.goal = params.get('goal')!;
    if (params.get('brand')) newFilters.brand = params.get('brand')!;
    if (params.get('featured') === 'true') newFilters.featured = true;
    if (params.get('bestseller') === 'true') newFilters.bestseller = true;
    if (params.get('minPrice')) newFilters.minPrice = parseFloat(params.get('minPrice')!);
    if (params.get('maxPrice')) newFilters.maxPrice = parseFloat(params.get('maxPrice')!);

    setFilters(newFilters);
    if (newFilters.minPrice || newFilters.maxPrice) {
      setPriceRange([newFilters.minPrice || 0, newFilters.maxPrice || 10000]);
    }
  }, [location]);

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
    retry: false,
  });

  const { data: products = [], isLoading, error } = useQuery<Product[]>({
    queryKey: ["/api/products", JSON.stringify(filters)],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });
      const response = await fetch(`/api/products?${params.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    },
  });

  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];
  const goals = [
    { value: 'muscle_gain', label: 'Muscle Gain' },
    { value: 'weight_loss', label: 'Weight Loss' },
    { value: 'energy_endurance', label: 'Energy & Endurance' },
    { value: 'health_wellness', label: 'Health & Wellness' },
  ];

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({});
    setPriceRange([0, 10000]);
  };

  const applyPriceFilter = () => {
    updateFilters({ minPrice: priceRange[0], maxPrice: priceRange[1] });
  };

  return (
    <div className="min-h-screen bg-background" data-testid="products-page">
      <AnnouncementBar />
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="font-heading text-4xl mb-2" data-testid="page-title">
              {filters.search ? `Search Results for "${filters.search}"` : 'All Products'}
            </h1>
            <p className="text-gray-400" data-testid="products-count">
              {isLoading ? 'Loading...' : `${products.length} products found`}
            </p>
          </div>
          
          <Button
            variant="outline"
            className="md:hidden mt-4 border-electric-orange text-electric-orange"
            onClick={() => setShowFilters(!showFilters)}
            data-testid="toggle-filters-button"
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Applied Filters */}
        {Object.keys(filters).length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6" data-testid="applied-filters">
            {Object.entries(filters).map(([key, value]) => (
              value && (
                <Badge 
                  key={key} 
                  variant="secondary" 
                  className="bg-electric-orange text-white"
                  data-testid={`filter-badge-${key}`}
                >
                  {key}: {value.toString()}
                  <button
                    className="ml-2 hover:text-gray-300"
                    onClick={() => updateFilters({ [key]: undefined })}
                    data-testid={`remove-filter-${key}`}
                  >
                    ×
                  </button>
                </Badge>
              )
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-gray-400 hover:text-white"
              data-testid="clear-all-filters"
            >
              Clear All
            </Button>
          </div>
        )}

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className={`w-full md:w-64 space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`} data-testid="filters-sidebar">
            <div className="bg-card-bg rounded-xl p-6">
              <h3 className="font-heading text-lg mb-4">FILTERS</h3>
              
              {/* Categories Filter */}
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex justify-between items-center w-full py-2 font-semibold text-left" data-testid="categories-filter-toggle">
                  Categories
                  <SlidersHorizontal className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-2 mt-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`category-${category.id}`}
                        checked={filters.categoryId === category.id}
                        onCheckedChange={(checked) => 
                          updateFilters({ categoryId: checked ? category.id : undefined })
                        }
                        data-testid={`category-filter-${category.id}`}
                      />
                      <Label htmlFor={`category-${category.id}`} className="text-sm">
                        {category.name}
                      </Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {/* Goals Filter */}
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex justify-between items-center w-full py-2 font-semibold text-left" data-testid="goals-filter-toggle">
                  Fitness Goals
                  <SlidersHorizontal className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-2 mt-2">
                  {goals.map((goal) => (
                    <div key={goal.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`goal-${goal.value}`}
                        checked={filters.goal === goal.value}
                        onCheckedChange={(checked) => 
                          updateFilters({ goal: checked ? goal.value : undefined })
                        }
                        data-testid={`goal-filter-${goal.value}`}
                      />
                      <Label htmlFor={`goal-${goal.value}`} className="text-sm">
                        {goal.label}
                      </Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {/* Price Range Filter */}
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex justify-between items-center w-full py-2 font-semibold text-left" data-testid="price-filter-toggle">
                  Price Range
                  <SlidersHorizontal className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2">
                  <div className="space-y-4">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={10000}
                      step={100}
                      className="w-full"
                      data-testid="price-range-slider"
                    />
                    <div className="flex justify-between text-sm text-gray-400">
                      <span data-testid="min-price-display">₹{priceRange[0]}</span>
                      <span data-testid="max-price-display">₹{priceRange[1]}</span>
                    </div>
                    <Button
                      onClick={applyPriceFilter}
                      size="sm"
                      className="w-full bg-electric-orange hover:bg-light-orange"
                      data-testid="apply-price-filter"
                    >
                      Apply Price Filter
                    </Button>
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Brand Filter */}
              {brands.length > 0 && (
                <Collapsible>
                  <CollapsibleTrigger className="flex justify-between items-center w-full py-2 font-semibold text-left" data-testid="brands-filter-toggle">
                    Brands
                    <SlidersHorizontal className="h-4 w-4" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-2 mt-2">
                    {brands.slice(0, 10).map((brand) => (
                      <div key={brand} className="flex items-center space-x-2">
                        <Checkbox
                          id={`brand-${brand}`}
                          checked={filters.brand === brand}
                          onCheckedChange={(checked) => 
                            updateFilters({ brand: checked ? brand : undefined })
                          }
                          data-testid={`brand-filter-${brand}`}
                        />
                        <Label htmlFor={`brand-${brand}`} className="text-sm">
                          {brand}
                        </Label>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
              )}
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-card-bg rounded-xl h-96 animate-pulse" data-testid={`product-skeleton-${i}`} />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-gray-400 mb-4">Failed to load products</p>
                <Button 
                  onClick={() => window.location.reload()} 
                  className="bg-electric-orange hover:bg-light-orange"
                  data-testid="retry-button"
                >
                  Try Again
                </Button>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <h2 className="font-heading text-2xl mb-4">No Products Found</h2>
                <p className="text-gray-400 mb-6">
                  Try adjusting your filters or search terms to find what you're looking for.
                </p>
                <Button 
                  onClick={clearFilters}
                  className="bg-electric-orange hover:bg-light-orange"
                  data-testid="clear-filters-no-results"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="products-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} showBestSellerBadge={true} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
