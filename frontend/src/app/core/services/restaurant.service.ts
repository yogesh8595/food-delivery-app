import { Injectable, signal } from '@angular/core';
import { Restaurant } from '../models/app.models';

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  private baseRestaurants: Restaurant[] = [
    {
      id: 'r1',
      name: 'The Burger Club',
      cuisine: 'Burgers, American, Fast Food',
      rating: 4.7,
      deliveryTime: 25,
      deliveryFee: 3.99,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
      featured: true,
      menu: [
        { id: 'm1', name: 'Signature Cheeseburger', description: 'Flame-grilled angus beef, cheddar, special sauce', price: 12.99, image: '', category: 'Burgers', isAvailable: true },
        { id: 'm2', name: 'Crispy Truffle Fries', description: 'Tossed in white truffle oil and parmesan cheese', price: 5.49, image: '', category: 'Sides', isAvailable: true }
      ]
    },
    {
      id: 'r2',
      name: 'Pizzeria Napoli',
      cuisine: 'Italian, Pizza, Pasta',
      rating: 4.9,
      deliveryTime: 35,
      deliveryFee: 4.99,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
      featured: true,
      menu: [
        { id: 'm3', name: 'Margherita Pizza', description: 'San Marzano tomatoes, fresh mozzarella, basil', price: 15.99, image: '', category: 'Pizza', isAvailable: true },
        { id: 'm4', name: 'Tiramisu', description: 'Housemade classic Italian espresso dessert', price: 7.99, image: '', category: 'Dessert', isAvailable: true }
      ]
    }
  ];

  restaurantsSignal = signal<Restaurant[]>(this.baseRestaurants);

  getRestaurants() {
    return this.restaurantsSignal.asReadonly();
  }

  getRestaurantById(id: string): Restaurant | undefined {
    return this.restaurantsSignal().find(r => r.id === id);
  }

  addRestaurant(newRest: Restaurant) {
    this.restaurantsSignal.update(list => [...list, newRest]);
  }
}