import { useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Star, ShoppingCart, Plus, Minus, Shield, Truck, Award, Heart } from "lucide-react";
import AnnouncementBar from "@/components/layout/announcement-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Product, Review, User } from "@shared/schema";

interface ReviewWithUser extends Review {
  user: User;
}

export default function ProductDetail() {
  const params = useParams();
  const slug = params.slug;
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const { addToCart, isAddingToCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: product, isLoading: productLoading, error: productError } = useQuery<Product>({
    queryKey: ["/api/products/slug", slug],
    queryFn: async () => {
      const response = await fetch(`/api/products/slug/${slug}`);
      if (!response.ok) {
        throw new Error('Product not found');
      }
      return response.json();
    },
    enabled: !!slug,
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery<ReviewWithUser[]>({
    queryKey: ["/api/products", product?.id, "reviews"],
    queryFn: async () => {
      const response = await fetch(`/api/products/${product!.id}/reviews`);
      if (!response.ok) {
        throw new Error('Failed to fetch reviews');
      }
      return response.json();
    },
    enabled: !!product?.id,
  });

  const reviewMutation = useMutation({
    mutationFn: async (reviewData: { rating: number; title?: string; comment?: string }) => {
      const response = await apiRequest("POST", `/api/products/${product!.id}/reviews`, reviewData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products", product!.id, "reviews"] });
      setReviewRating(5);
      setReviewTitle("");
      setReviewComment("");
      toast({
        title: "Review Submitted",
        description: "Thank you for your feedback!",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({ productId: product.id, quantity });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to submit a review.",
        variant: "destructive",
      });
      return;
    }
    reviewMutation.mutate({
      rating: reviewRating,
      title: reviewTitle || undefined,
      comment: reviewComment || undefined,
    });
  };

  if (productLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AnnouncementBar />
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card-bg rounded-xl h-96 animate-pulse" />
            <div className="space-y-4">
              <div className="bg-card-bg rounded h-8 animate-pulse" />
              <div className="bg-card-bg rounded h-4 animate-pulse w-3/4" />
              <div className="bg-card-bg rounded h-12 animate-pulse" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (productError || !product) {
    return (
      <div className="min-h-screen bg-background">
        <AnnouncementBar />
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="font-heading text-3xl mb-4">Product Not Found</h1>
          <p className="text-gray-400 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Button 
            onClick={() => window.history.back()}
            className="bg-electric-orange hover:bg-light-orange"
            data-testid="go-back-button"
          >
            Go Back
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const originalPrice = parseFloat(product.price);
  const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
  const displayPrice = salePrice || originalPrice;
  const rating = parseFloat(product.rating || "0");
  const images = product.imageUrls && product.imageUrls.length > 0 
    ? product.imageUrls 
    : [product.imageUrl || "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"];

  return (
    <div className="min-h-screen bg-background" data-testid="product-detail-page">
      <AnnouncementBar />
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6" data-testid="breadcrumb">
          Home / Products / {product.name}
        </nav>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6" data-testid="main-product-image">
              <img 
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-contain"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto" data-testid="product-image-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 bg-white rounded-lg p-2 border-2 transition-colors ${
                      selectedImage === index ? 'border-electric-orange' : 'border-transparent'
                    }`}
                    data-testid={`thumbnail-${index}`}
                  >
                    <img 
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {product.brand && (
                <p className="text-gray-400 text-sm mb-2" data-testid="product-brand">{product.brand}</p>
              )}
              <h1 className="font-heading text-4xl mb-4" data-testid="product-name">{product.name}</h1>
              
              {/* Badges */}
              <div className="flex gap-2 mb-4">
                {product.isBestSeller && (
                  <Badge className="bg-electric-orange text-white" data-testid="best-seller-badge">
                    BEST SELLER
                  </Badge>
                )}
                {product.isFeatured && (
                  <Badge className="bg-blue-600 text-white" data-testid="featured-badge">
                    FEATURED
                  </Badge>
                )}
              </div>

              {/* Rating */}
              {rating > 0 && (
                <div className="flex items-center gap-2 mb-4" data-testid="product-rating">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-5 w-5 ${i < Math.floor(rating) ? 'fill-current' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400">({product.reviewCount} reviews)</span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-center gap-4 mb-6" data-testid="product-pricing">
                <span className="text-3xl font-bold text-electric-orange">
                  ₹{displayPrice.toLocaleString()}
                </span>
                {salePrice && (
                  <span className="text-xl text-gray-400 line-through">
                    ₹{originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Product Details */}
              <div className="space-y-2 mb-6 text-sm text-gray-300">
                {product.flavor && (
                  <p data-testid="product-flavor"><strong>Flavor:</strong> {product.flavor}</p>
                )}
                {product.size && (
                  <p data-testid="product-size"><strong>Size:</strong> {product.size}</p>
                )}
                <p data-testid="product-stock">
                  <strong>Stock:</strong> 
                  <span className={product.stock > 0 ? 'text-green-400 ml-1' : 'text-red-400 ml-1'}>
                    {product.stock > 0 ? `${product.stock} available` : 'Out of Stock'}
                  </span>
                </p>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="quantity">Quantity:</Label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    data-testid="decrease-quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center" data-testid="quantity-display">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={quantity >= product.stock}
                    data-testid="increase-quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Button 
                onClick={handleAddToCart}
                disabled={isAddingToCart || product.stock === 0}
                className="w-full bg-electric-orange hover:bg-light-orange text-white font-bold py-4 text-lg"
                data-testid="add-to-cart-button"
              >
                {product.stock === 0 ? (
                  "OUT OF STOCK"
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    ADD TO CART - ₹{(displayPrice * quantity).toLocaleString()}
                  </>
                )}
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border-gray">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Shield className="h-5 w-5 text-electric-orange" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Truck className="h-5 w-5 text-electric-orange" />
                <span>Same-Day Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Award className="h-5 w-5 text-electric-orange" />
                <span>Lab Verified</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Heart className="h-5 w-5 text-electric-orange" />
                <span>Expert Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-12" data-testid="product-tabs">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description" data-testid="description-tab">Description</TabsTrigger>
            <TabsTrigger value="reviews" data-testid="reviews-tab">
              Reviews ({reviews.length})
            </TabsTrigger>
            <TabsTrigger value="specifications" data-testid="specifications-tab">Specifications</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="bg-card-bg rounded-xl p-6 mt-6">
            <div data-testid="product-description">
              {product.description ? (
                <div className="prose prose-invert max-w-none">
                  <p>{product.description}</p>
                </div>
              ) : (
                <p className="text-gray-400">No description available.</p>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              {/* Write Review Form */}
              {user && (
                <div className="bg-card-bg rounded-xl p-6">
                  <h3 className="font-heading text-xl mb-4">Write a Review</h3>
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                      <Label htmlFor="rating">Rating</Label>
                      <Select value={reviewRating.toString()} onValueChange={(value) => setReviewRating(parseInt(value))}>
                        <SelectTrigger data-testid="review-rating-select">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[5, 4, 3, 2, 1].map((rating) => (
                            <SelectItem key={rating} value={rating.toString()}>
                              {rating} Star{rating !== 1 ? 's' : ''}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="review-title">Title (Optional)</Label>
                      <input
                        id="review-title"
                        type="text"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        className="w-full bg-background border border-border-gray rounded-lg px-4 py-2 text-white"
                        placeholder="Summary of your review"
                        data-testid="review-title-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="review-comment">Comment (Optional)</Label>
                      <Textarea
                        id="review-comment"
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share your experience with this product"
                        className="bg-background border-border-gray"
                        rows={4}
                        data-testid="review-comment-textarea"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={reviewMutation.isPending}
                      className="bg-electric-orange hover:bg-light-orange"
                      data-testid="submit-review-button"
                    >
                      {reviewMutation.isPending ? 'Submitting...' : 'Submit Review'}
                    </Button>
                  </form>
                </div>
              )}

              {/* Reviews List */}
              <div className="space-y-4">
                {reviewsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
                  </div>
                ) : reviews.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <p>No reviews yet. Be the first to review this product!</p>
                  </div>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="bg-card-bg rounded-xl p-6" data-testid={`review-${review.id}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold" data-testid={`review-author-${review.id}`}>
                              {review.user.firstName || 'Anonymous'}
                            </span>
                            {review.isVerified && (
                              <Badge variant="outline" className="text-green-400 border-green-400">
                                Verified Purchase
                              </Badge>
                            )}
                          </div>
                          <div className="flex text-yellow-400 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${i < review.rating ? 'fill-current' : ''}`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-400" data-testid={`review-date-${review.id}`}>
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {review.title && (
                        <h4 className="font-semibold mb-2" data-testid={`review-title-${review.id}`}>
                          {review.title}
                        </h4>
                      )}
                      {review.comment && (
                        <p className="text-gray-300" data-testid={`review-comment-${review.id}`}>
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="specifications" className="bg-card-bg rounded-xl p-6 mt-6">
            <div className="grid md:grid-cols-2 gap-6" data-testid="product-specifications">
              <div>
                <h4 className="font-semibold mb-3">Product Details</h4>
                <div className="space-y-2 text-sm">
                  {product.brand && <p><strong>Brand:</strong> {product.brand}</p>}
                  {product.flavor && <p><strong>Flavor:</strong> {product.flavor}</p>}
                  {product.size && <p><strong>Size:</strong> {product.size}</p>}
                  {product.goal && <p><strong>Fitness Goal:</strong> {product.goal.replace('_', ' ').toUpperCase()}</p>}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Additional Info</h4>
                <div className="space-y-2 text-sm">
                  <p><strong>Stock:</strong> {product.stock} available</p>
                  <p><strong>Product ID:</strong> {product.id}</p>
                  <p><strong>Added:</strong> {new Date(product.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
