export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  token?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isAvailable: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number; // in minutes
  deliveryFee: number;
  image: string;
  menu: MenuItem[];
  featured?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  restaurantId: string;
}

export interface Order {
  id: string;
  restaurantName: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Placed' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  date: string;
  deliveryAddress: string;
}