import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { CreditCard, Truck, Shield, CheckCircle } from "lucide-react";
import AnnouncementBar from "@/components/layout/announcement-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { OrderFormData, ShippingAddress } from "@/types";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState<OrderFormData>({
    shippingAddress: {
      fullName: user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : '',
      phoneNumber: '',
      addressLine1: '',
      addressLine2: '',
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '',
      landmark: '',
    },
    paymentMethod: 'cod',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!user) {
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

    if (cartItems.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Your cart is empty. Add some items before checkout.",
        variant: "destructive",
      });
      setLocation("/products");
    }
  }, [user, cartItems, setLocation, toast]);

  const orderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest("POST", "/api/orders", orderData);
      return response.json();
    },
    onSuccess: (order) => {
      clearCart();
      toast({
        title: "Order Placed Successfully!",
        description: `Your order #${order.orderNumber} has been placed.`,
      });
      setLocation(`/order-confirmation/${order.id}`);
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
        title: "Order Failed",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.shippingAddress.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!formData.shippingAddress.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    }
    if (!formData.shippingAddress.addressLine1.trim()) {
      newErrors.addressLine1 = "Address is required";
    }
    if (!formData.shippingAddress.pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Form Errors",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const deliveryFee = cartTotal >= 1000 ? 0 : 50;
    const total = cartTotal + deliveryFee;

    const orderData = {
      subtotal: cartTotal.toFixed(2),
      deliveryFee: deliveryFee.toFixed(2),
      total: total.toFixed(2),
      shippingAddress: formData.shippingAddress,
      phoneNumber: formData.shippingAddress.phoneNumber,
      paymentMethod: formData.paymentMethod,
      paymentStatus: formData.paymentMethod === 'cod' ? 'pending' : 'paid',
      notes: formData.notes || undefined,
      items: cartItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: parseFloat(item.product.salePrice || item.product.price),
      })),
    };

    orderMutation.mutate(orderData);
  };

  const updateShippingAddress = (field: keyof ShippingAddress, value: string) => {
    setFormData(prev => ({
      ...prev,
      shippingAddress: {
        ...prev.shippingAddress,
        [field]: value,
      },
    }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (cartItems.length === 0) {
    return null;
  }

  const deliveryFee = cartTotal >= 1000 ? 0 : 50;
  const grandTotal = cartTotal + deliveryFee;

  return (
    <div className="min-h-screen bg-background" data-testid="checkout-page">
      <AnnouncementBar />
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-heading text-4xl mb-8" data-testid="checkout-title">CHECKOUT</h1>
        
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Address */}
            <Card data-testid="shipping-address-section">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.shippingAddress.fullName}
                      onChange={(e) => updateShippingAddress('fullName', e.target.value)}
                      className={`bg-background border-border-gray ${errors.fullName ? 'border-red-500' : ''}`}
                      data-testid="fullname-input"
                    />
                    {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input
                      id="phoneNumber"
                      value={formData.shippingAddress.phoneNumber}
                      onChange={(e) => updateShippingAddress('phoneNumber', e.target.value)}
                      className={`bg-background border-border-gray ${errors.phoneNumber ? 'border-red-500' : ''}`}
                      data-testid="phone-input"
                    />
                    {errors.phoneNumber && <p className="text-red-400 text-sm mt-1">{errors.phoneNumber}</p>}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="addressLine1">Address Line 1 *</Label>
                  <Input
                    id="addressLine1"
                    value={formData.shippingAddress.addressLine1}
                    onChange={(e) => updateShippingAddress('addressLine1', e.target.value)}
                    className={`bg-background border-border-gray ${errors.addressLine1 ? 'border-red-500' : ''}`}
                    placeholder="House/Flat No, Building Name, Street"
                    data-testid="address1-input"
                  />
                  {errors.addressLine1 && <p className="text-red-400 text-sm mt-1">{errors.addressLine1}</p>}
                </div>
                
                <div>
                  <Label htmlFor="addressLine2">Address Line 2</Label>
                  <Input
                    id="addressLine2"
                    value={formData.shippingAddress.addressLine2}
                    onChange={(e) => updateShippingAddress('addressLine2', e.target.value)}
                    className="bg-background border-border-gray"
                    placeholder="Area, Locality"
                    data-testid="address2-input"
                  />
                </div>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.shippingAddress.city}
                      onChange={(e) => updateShippingAddress('city', e.target.value)}
                      className="bg-background border-border-gray"
                      data-testid="city-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={formData.shippingAddress.state}
                      onChange={(e) => updateShippingAddress('state', e.target.value)}
                      className="bg-background border-border-gray"
                      data-testid="state-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input
                      id="pincode"
                      value={formData.shippingAddress.pincode}
                      onChange={(e) => updateShippingAddress('pincode', e.target.value)}
                      className={`bg-background border-border-gray ${errors.pincode ? 'border-red-500' : ''}`}
                      data-testid="pincode-input"
                    />
                    {errors.pincode && <p className="text-red-400 text-sm mt-1">{errors.pincode}</p>}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="landmark">Landmark</Label>
                  <Input
                    id="landmark"
                    value={formData.shippingAddress.landmark}
                    onChange={(e) => updateShippingAddress('landmark', e.target.value)}
                    className="bg-background border-border-gray"
                    placeholder="Near..."
                    data-testid="landmark-input"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card data-testid="payment-method-section">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(value: 'cod' | 'online') => setFormData(prev => ({ ...prev, paymentMethod: value }))}
                  data-testid="payment-method-selection"
                >
                  <div className="flex items-center space-x-2 p-4 border border-border-gray rounded-lg">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Cash on Delivery</div>
                      <p className="text-sm text-gray-400">Pay when your order arrives</p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border border-border-gray rounded-lg opacity-50">
                    <RadioGroupItem value="online" id="online" disabled />
                    <Label htmlFor="online" className="flex-1">
                      <div className="font-semibold">Online Payment</div>
                      <p className="text-sm text-gray-400">Coming soon...</p>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Order Notes */}
            <Card data-testid="order-notes-section">
              <CardHeader>
                <CardTitle>Order Notes (Optional)</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Any special instructions for delivery..."
                  className="bg-background border-border-gray"
                  rows={3}
                  data-testid="order-notes-textarea"
                />
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8" data-testid="checkout-order-summary">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 text-sm" data-testid={`checkout-item-${item.id}`}>
                      <img 
                        src={item.product.imageUrl || "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"} 
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.product.name}</p>
                        <p className="text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">
                        ₹{(parseFloat(item.product.salePrice || item.product.price) * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <hr className="border-border-gray" />

                {/* Order Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span data-testid="checkout-subtotal">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className={deliveryFee === 0 ? 'text-green-400' : ''} data-testid="checkout-delivery-fee">
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <hr className="border-border-gray" />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-electric-orange" data-testid="checkout-total">
                      ₹{grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button 
                  type="submit"
                  disabled={orderMutation.isPending}
                  className="w-full bg-electric-orange hover:bg-light-orange text-white font-bold py-3 text-lg"
                  data-testid="place-order-button"
                >
                  {orderMutation.isPending ? 'PLACING ORDER...' : 'PLACE ORDER'}
                </Button>

                {/* Trust Indicators */}
                <div className="space-y-2 pt-4 border-t border-border-gray">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Shield className="h-4 w-4 text-electric-orange" />
                    <span>100% Secure Checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="h-4 w-4 text-electric-orange" />
                    <span>Same-day delivery in Ahmedabad</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="h-4 w-4 text-electric-orange" />
                    <span>Cash on delivery available</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
}
