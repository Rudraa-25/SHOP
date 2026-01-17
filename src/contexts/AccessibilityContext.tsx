import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type AccessibilityMode = 'standard' | 'vision' | 'motor' | 'cognitive' | 'hearing';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  unit: string;
}

interface AccessibilityContextType {
  mode: AccessibilityMode;
  setMode: (mode: AccessibilityMode) => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  announceToScreenReader: (message: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<AccessibilityMode>('standard');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [announcement, setAnnouncement] = useState('');

  // Vibration helper for hearing mode
  const vibrate = (pattern: number | number[]) => {
    if ('vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  };

  // Apply mode-specific classes to body
  useEffect(() => {
    const body = document.body;
    body.classList.remove('epaper-mode', 'large-text', 'reduced-motion', 'hearing-mode');
    
    switch (mode) {
      case 'vision':
        body.classList.add('epaper-mode', 'large-text');
        break;
      case 'motor':
        body.classList.add('large-text');
        break;
      case 'cognitive':
        body.classList.add('reduced-motion');
        break;
      case 'hearing':
        body.classList.add('hearing-mode');
        break;
    }
  }, [mode]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    
    // Vibrate for hearing mode feedback
    if (mode === 'hearing') {
      vibrate([50, 30, 50]); // Short success pattern
    }
    
    announceToScreenReader(`${item.name} added to cart`);
  };

  const removeFromCart = (id: string) => {
    const item = cart.find(i => i.id === id);
    setCart(prev => prev.filter(i => i.id !== id));
    
    // Vibrate for hearing mode feedback
    if (mode === 'hearing') {
      vibrate(100); // Single vibration for removal
    }
    
    if (item) {
      announceToScreenReader(`${item.name} removed from cart`);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(i => 
      i.id === id ? { ...i, quantity } : i
    ));
    
    // Vibrate for hearing mode feedback
    if (mode === 'hearing') {
      vibrate(30); // Quick tap
    }
  };

  const clearCart = () => {
    setCart([]);
    
    // Long vibration for clear action
    if (mode === 'hearing') {
      vibrate([100, 50, 100]);
    }
    
    announceToScreenReader('Cart cleared');
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const announceToScreenReader = (message: string) => {
    setAnnouncement(message);
    setTimeout(() => setAnnouncement(''), 1000);
  };

  return (
    <AccessibilityContext.Provider value={{
      mode,
      setMode,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      announceToScreenReader,
    }}>
      {children}
      {/* Live Region for Screen Reader Announcements */}
      <div 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}
