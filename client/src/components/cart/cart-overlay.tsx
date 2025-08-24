import { X, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { Link } from "wouter";

interface CartOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartOverlay({ isOpen, onClose }: CartOverlayProps) {
  const { cartItems, cartTotal, updateQuantity, removeItem, isUpdatingQuantity, isRemovingItem } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" data-testid="cart-overlay">
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card-bg shadow-xl">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-border-gray">
            <h3 className="font-heading text-2xl">YOUR CART</h3>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white transition-colors"
              onClick={onClose}
              data-testid="cart-close-button"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-400 mt-8">
                <p className="mb-4">Your cart is empty</p>
                <Button 
                  onClick={onClose}
                  className="bg-electric-orange hover:bg-light-orange"
                  data-testid="continue-shopping-button"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 border-b border-border-gray pb-4 mb-4" data-testid={`cart-item-${item.id}`}>
                    <img 
                      src={item.product.imageUrl || "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"} 
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded"
                      data-testid={`cart-item-image-${item.id}`}
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm" data-testid={`cart-item-name-${item.id}`}>
                        {item.product.name}
                      </h4>
                      {(item.product.brand || item.product.flavor || item.product.size) && (
                        <p className="text-gray-400 text-sm" data-testid={`cart-item-variant-${item.id}`}>
                          {[item.product.brand, item.product.flavor, item.product.size].filter(Boolean).join(", ")}
                        </p>
                      )}
                      <p className="text-electric-orange font-bold" data-testid={`cart-item-price-${item.id}`}>
                        ₹{parseFloat(item.product.salePrice || item.product.price).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0 bg-border-gray border-border-gray hover:bg-electric-orange transition-colors"
                        onClick={() => updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) })}
                        disabled={isUpdatingQuantity || item.quantity <= 1}
                        data-testid={`decrease-quantity-${item.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center" data-testid={`cart-item-quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-8 h-8 p-0 bg-border-gray border-border-gray hover:bg-electric-orange transition-colors"
                        onClick={() => updateQuantity({ id: item.id, quantity: item.quantity + 1 })}
                        disabled={isUpdatingQuantity}
                        data-testid={`increase-quantity-${item.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-red-400"
                      onClick={() => removeItem(item.id)}
                      disabled={isRemovingItem}
                      data-testid={`remove-item-${item.id}`}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </>
            )}
          </div>
          
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-border-gray">
              <div className="flex justify-between items-center mb-4">
                <span className="font-heading text-xl">TOTAL:</span>
                <span className="font-heading text-xl text-electric-orange" data-testid="cart-total">
                  ₹{cartTotal.toLocaleString()}
                </span>
              </div>
              <Link href="/checkout">
                <Button 
                  className="w-full bg-electric-orange hover:bg-light-orange text-white font-bold py-3 rounded-lg transition-colors mb-3"
                  onClick={onClose}
                  data-testid="proceed-to-checkout-button"
                >
                  PROCEED TO CHECKOUT
                </Button>
              </Link>
              <Link href="/cart">
                <Button 
                  variant="outline"
                  className="w-full border-electric-orange text-electric-orange hover:bg-electric-orange hover:text-white font-bold py-3 rounded-lg transition-all"
                  onClick={onClose}
                  data-testid="view-cart-button"
                >
                  VIEW CART
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
