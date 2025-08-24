export interface CartItemWithProduct {
  id: number;
  userId: string;
  productId: number;
  quantity: number;
  createdAt: string;
  updatedAt: string;
  product: {
    id: number;
    name: string;
    price: string;
    salePrice?: string;
    imageUrl?: string;
    brand?: string;
    flavor?: string;
    size?: string;
  };
}

export interface SearchFilters {
  search?: string;
  categoryId?: number;
  goal?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  featured?: boolean;
  bestseller?: boolean;
  limit?: number;
  offset?: number;
}

export interface ShippingAddress {
  fullName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

export interface OrderFormData {
  shippingAddress: ShippingAddress;
  paymentMethod: 'cod' | 'online';
  notes?: string;
}
