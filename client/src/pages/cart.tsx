import { Plus, Minus, X, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import AnnouncementBar from "@/components/layout/announcement-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";

export default function Cart() {
  const { 
    cartItems, 
    cartTotal, 
    updateQuantity, 
    removeItem, 
    clearCart,
    isLoading,
    isUpdatingQuantity,
    isRemovingItem,
    isClearingCart 
  } = useCart();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AnnouncementBar />
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="bg-card-bg rounded h-8 w-64" />
            <div className="bg-card-bg rounded h-32" />
            <div className="bg-card-bg rounded h-32" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="cart-page">
      <AnnouncementBar />
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading text-4xl" data-testid="cart-title">YOUR CART</h1>
          {cartItems.length > 0 && (
            <Button
              variant="outline"
              onClick={clearCart}
              disabled={isClearingCart}
              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
              data-testid="clear-cart-button"
            >
              Clear Cart
            </Button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-16" data-testid="empty-cart">
            <ShoppingBag className="h-24 w-24 mx-auto mb-6 text-gray-400" />
            <h2 className="font-heading text-3xl mb-4">Your Cart is Empty</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Looks like you haven't added any supplements to your cart yet. 
              Browse our products and find what you need to reach your fitness goals.
            </p>
            <Link href="/products">
              <Button 
                className="bg-electric-orange hover:bg-light-orange text-white font-bold py-3 px-8"
                data-testid="continue-shopping-button"
              >
                START SHOPPING
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4" data-testid="cart-items-list">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-card-bg rounded-xl p-6 flex items-center gap-6"
                  data-testid={`cart-item-${item.id}`}
                >
                  <Link href={`/product/${item.product.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <img 
                      src={item.product.imageUrl || "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"} 
                      alt={item.product.name}
                      className="w-24 h-24 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                      data-testid={`cart-item-image-${item.id}`}
                    />
                  </Link>
                  
                  <div className="flex-1">
                    <Link href={`/product/${item.product.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      <h3 className="font-semibold text-lg mb-2 hover:text-electric-orange transition-colors cursor-pointer" data-testid={`cart-item-name-${item.id}`}>
                        {item.product.name}
                      </h3>
                    </Link>
                    
                    {(item.product.brand || item.product.flavor || item.product.size) && (
                      <p className="text-gray-400 text-sm mb-2" data-testid={`cart-item-details-${item.id}`}>
                        {[item.product.brand, item.product.flavor, item.product.size].filter(Boolean).join(" • ")}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) })}
                          disabled={isUpdatingQuantity || item.quantity <= 1}
                          className="w-8 h-8 p-0"
                          data-testid={`decrease-quantity-${item.id}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-12 text-center font-semibold" data-testid={`cart-item-quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity({ id: item.id, quantity: item.quantity + 1 })}
                          disabled={isUpdatingQuantity}
                          className="w-8 h-8 p-0"
                          data-testid={`increase-quantity-${item.id}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-electric-orange font-bold text-lg" data-testid={`cart-item-total-${item.id}`}>
                          ₹{(parseFloat(item.product.salePrice || item.product.price) * item.quantity).toLocaleString()}
                        </p>
                        {item.product.salePrice && (
                          <p className="text-gray-400 text-sm line-through">
                            ₹{(parseFloat(item.product.price) * item.quantity).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(item.id)}
                    disabled={isRemovingItem}
                    className="text-gray-400 hover:text-red-400"
                    data-testid={`remove-item-${item.id}`}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card-bg rounded-xl p-6 sticky top-8" data-testid="order-summary">
                <h3 className="font-heading text-2xl mb-6">ORDER SUMMARY</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                    <span data-testid="cart-subtotal">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className={cartTotal >= 1000 ? 'text-green-400' : ''} data-testid="delivery-fee">
                      {cartTotal >= 1000 ? 'FREE' : '₹50'}
                    </span>
                  </div>
                  
                  {cartTotal < 1000 && (
                    <p className="text-sm text-yellow-400" data-testid="free-delivery-message">
                      Add ₹{(1000 - cartTotal).toLocaleString()} more for free delivery!
                    </p>
                  )}
                  
                  <hr className="border-border-gray" />
                  
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-electric-orange" data-testid="cart-grand-total">
                      ₹{(cartTotal + (cartTotal >= 1000 ? 0 : 50)).toLocaleString()}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link href="/checkout">
                    <Button 
                      className="w-full bg-electric-orange hover:bg-light-orange text-white font-bold py-3 text-lg"
                      data-testid="proceed-to-checkout-button"
                    >
                      PROCEED TO CHECKOUT
                    </Button>
                  </Link>
                  
                  <Link href="/products">
                    <Button 
                      variant="outline"
                      className="w-full border-electric-orange text-electric-orange hover:bg-electric-orange hover:text-white"
                      data-testid="continue-shopping-from-cart-button"
                    >
                      CONTINUE SHOPPING
                    </Button>
                  </Link>
                </div>
                
                {/* Trust Indicators */}
                <div className="mt-6 pt-6 border-t border-border-gray space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    Same-day delivery in Ahmedabad
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    100% authentic products
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    Cash on delivery available
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
