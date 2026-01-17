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
  playFeedbackSound: (type: 'success' | 'alert' | 'neutral') => void;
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

  // Sound feedback helper using Web Audio API
  const playFeedbackSound = (type: 'success' | 'alert' | 'neutral') => {
    // Only play for hearing or cognitive modes
    if (mode !== 'hearing' && mode !== 'cognitive') return;

    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'success') {
        // Higher pitched "ting"
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'alert') {
        // Lower pitched "bop"
        osc.type = 'square';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else {
        // Neutral "blip"
        osc.frequency.setValueAtTime(400, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      }
    } catch (e) {
      console.error("Audio playback failed", e);
    }
  };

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

    // Vibrate and Sound
    if (mode === 'hearing') {
      vibrate([50, 30, 50]);
    }
    playFeedbackSound('success');

    announceToScreenReader(`${item.name} added to cart`);
  };

  const removeFromCart = (id: string) => {
    const item = cart.find(i => i.id === id);
    setCart(prev => prev.filter(i => i.id !== id));

    // Vibrate and Sound
    if (mode === 'hearing') {
      vibrate(100);
    }
    playFeedbackSound('alert');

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

    // Vibrate and Sound
    if (mode === 'hearing') {
      vibrate(30);
    }
    playFeedbackSound('neutral');
  };

  const clearCart = () => {
    setCart([]);

    // Vibrate and Sound
    if (mode === 'hearing') {
      vibrate([100, 50, 100]);
    }
    playFeedbackSound('alert');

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
      playFeedbackSound,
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
