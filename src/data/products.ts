export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  description: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 'apple-1',
    name: 'Fresh Apples',
    price: 40,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&h=200&fit=crop',
    description: 'Crisp red apples, locally sourced',
    category: 'Fruits'
  },
  {
    id: 'banana-1',
    name: 'Ripe Bananas',
    price: 30,
    unit: 'dozen',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=200&h=200&fit=crop',
    description: 'Sweet yellow bananas, rich in potassium',
    category: 'Fruits'
  },
  {
    id: 'milk-1',
    name: 'Fresh Milk',
    price: 60,
    unit: 'liter',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&h=200&fit=crop',
    description: 'Farm fresh whole milk, pasteurized',
    category: 'Dairy'
  },
  {
    id: 'bread-1',
    name: 'Whole Wheat Bread',
    price: 45,
    unit: 'pack',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop',
    description: 'Soft whole wheat bread, freshly baked',
    category: 'Bakery'
  },
  {
    id: 'eggs-1',
    name: 'Farm Eggs',
    price: 80,
    unit: 'dozen',
    image: 'https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=200&h=200&fit=crop',
    description: 'Free-range eggs from local farms',
    category: 'Dairy'
  },
  {
    id: 'tomato-1',
    name: 'Fresh Tomatoes',
    price: 35,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1546470427-227c7369a05b?w=200&h=200&fit=crop',
    description: 'Ripe red tomatoes, perfect for cooking',
    category: 'Vegetables'
  },
  {
    id: 'potato-1',
    name: 'Potatoes',
    price: 25,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber72a?w=200&h=200&fit=crop',
    description: 'Fresh potatoes, versatile for any dish',
    category: 'Vegetables'
  },
  {
    id: 'rice-1',
    name: 'Basmati Rice',
    price: 120,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop',
    description: 'Premium long-grain basmati rice',
    category: 'Grains'
  }
];
