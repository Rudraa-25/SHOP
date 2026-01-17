import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { SkipLink } from '../components/SkipLink';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export default function Cart() {
  const navigate = useNavigate();
  const { mode, cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useAccessibility();
  const [flashItems, setFlashItems] = useState<Set<string>>(new Set());
  
  const isEpaper = mode === 'vision';
  const isLargeTarget = mode === 'vision' || mode === 'motor';
  const isCognitive = mode === 'cognitive';
  const isHearing = mode === 'hearing';

  const triggerFlash = (id: string) => {
    if (isHearing) {
      setFlashItems(prev => new Set([...prev, id]));
      setTimeout(() => {
        setFlashItems(prev => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }, 400);
    }
  };

  const handleQuantityChange = (id: string, newQuantity: number) => {
    updateQuantity(id, newQuantity);
    triggerFlash(id);
  };

  if (cart.length === 0) {
    return (
      <div className="h-full flex flex-col">
        <SkipLink />
        <Header title="Cart" showBack={true} showCart={false} />
        
        <main 
          id="main-content" 
          className="flex-1 flex flex-col items-center justify-center px-5 pb-28"
          role="main"
        >
          <div 
            className={`
              w-24 h-24 rounded-2xl flex items-center justify-center mb-4
              ${isEpaper ? 'bg-foreground' : 'bg-muted'}
            `}
            aria-hidden="true"
          >
            <ShoppingBag 
              className={`w-12 h-12 ${isEpaper ? 'text-background' : 'text-muted-foreground'}`} 
            />
          </div>
          
          <h2 className={`font-bold mb-2 ${isLargeTarget ? 'text-2xl' : 'text-xl'}`}>
            Your cart is empty
          </h2>
          
          <p className={`text-muted-foreground text-center mb-6 ${isLargeTarget ? 'text-lg' : ''}`}>
            {isCognitive ? 'Add items to start' : 'Add some groceries to get started'}
          </p>
          
          <button
            onClick={() => navigate('/products')}
            className={`
              ${isLargeTarget ? 'touch-target-large px-8 text-lg' : 'touch-target px-6'}
              inline-flex items-center justify-center rounded-xl font-semibold
              ${isEpaper 
                ? 'bg-foreground text-background border-2 border-foreground' 
                : isHearing
                  ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
              active:scale-95 transition-transform
            `}
          >
            Browse Products
          </button>
        </main>
        
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <SkipLink />
      <Header title="Cart" showBack={true} showCart={false} />
      
      <main 
        id="main-content" 
        className="flex-1 overflow-y-auto pb-48 px-5 py-4"
        role="main"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className={`font-bold ${isLargeTarget ? 'text-xl' : 'text-lg'}`}>
            {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
          </h2>
          
          <button
            onClick={clearCart}
            className={`
              touch-target flex items-center justify-center gap-2 px-4 rounded-xl
              ${isEpaper 
                ? 'bg-foreground text-background border-2 border-foreground' 
                : 'bg-destructive/10 text-destructive hover:bg-destructive/20'
              }
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2
              active:scale-95 transition-transform
            `}
            aria-label="Clear all items from cart"
          >
            <Trash2 className="w-5 h-5" />
            <span className={`font-medium ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
              Clear
            </span>
          </button>
        </div>
        
        {/* Cart Items */}
        <ul className="space-y-3" role="list" aria-label="Cart items">
          {cart.map(item => (
            <li 
              key={item.id}
              className={`
                ${isEpaper 
                  ? 'bg-card border-2 border-foreground' 
                  : flashItems.has(item.id)
                    ? 'bg-card border-2 border-mode-hearing shadow-lg hearing-success-flash'
                    : 'bg-card border border-border shadow-sm'
                }
                rounded-xl p-4 animate-slide-up transition-all duration-200
              `}
            >
              <div className="flex gap-4">
                <div 
                  className={`
                    w-20 h-20 rounded-xl overflow-hidden flex-shrink-0
                    ${isEpaper ? 'border-2 border-foreground grayscale' : 'bg-muted'}
                  `}
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className={`w-full h-full object-cover ${isEpaper ? 'grayscale contrast-125' : ''}`}
                  />
                </div>
                
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className={`font-bold text-foreground ${isLargeTarget ? 'text-lg' : ''}`}>
                      {item.name}
                    </h3>
                    <p className={`text-muted-foreground ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                      ₹{item.price}/{item.unit}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div 
                      className={`
                        flex items-center gap-1 rounded-lg p-1
                        ${isEpaper 
                          ? 'bg-foreground' 
                          : isHearing
                            ? 'bg-mode-hearing/20 border-2 border-mode-hearing'
                            : 'bg-secondary'
                        }
                      `}
                      role="group"
                      aria-label={`Quantity controls for ${item.name}`}
                    >
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className={`
                          ${isLargeTarget ? 'w-12 h-12' : 'w-10 h-10'}
                          flex items-center justify-center rounded-md
                          ${isEpaper 
                            ? 'bg-background text-foreground' 
                            : 'bg-card text-foreground hover:bg-muted'
                          }
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
                          active:scale-95 transition-transform
                        `}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="w-5 h-5" strokeWidth={3} />
                      </button>
                      
                      <span 
                        className={`
                          ${isLargeTarget ? 'w-10 text-lg' : 'w-8'}
                          text-center font-bold
                          ${isEpaper ? 'text-background' : isHearing ? 'text-mode-hearing' : 'text-foreground'}
                        `}
                        aria-live="polite"
                      >
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className={`
                          ${isLargeTarget ? 'w-12 h-12' : 'w-10 h-10'}
                          flex items-center justify-center rounded-md
                          ${isEpaper 
                            ? 'bg-background text-foreground' 
                            : isHearing
                              ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90'
                              : 'bg-primary text-primary-foreground hover:bg-primary/90'
                          }
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
                          active:scale-95 transition-transform
                        `}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="w-5 h-5" strokeWidth={3} />
                      </button>
                    </div>
                    
                    <p className={`font-bold ${isEpaper ? 'text-foreground' : 'text-primary'} ${isLargeTarget ? 'text-xl' : 'text-lg'}`}>
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Visual confirmation for hearing mode */}
              {isHearing && (
                <div 
                  className={`
                    mt-3 p-2 rounded-lg text-center font-semibold transition-all duration-200
                    ${flashItems.has(item.id)
                      ? 'bg-mode-hearing text-white'
                      : 'bg-success/20 border-2 border-success text-success'
                    }
                  `}
                  role="status"
                >
                  <span className="text-sm flex items-center justify-center gap-2">
                    <span className="text-lg">✓</span>
                    {item.quantity} × ₹{item.price} = ₹{item.price * item.quantity}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </main>
      
      {/* Checkout Footer */}
      <div 
        className={`
          fixed bottom-20 left-1/2 -translate-x-1/2 w-[398px] px-5 py-4
          ${isEpaper 
            ? 'bg-background border-t-2 border-foreground' 
            : 'bg-background/95 backdrop-blur-sm border-t border-border'
          }
          rounded-t-2xl shadow-xl
        `}
      >
        <div className="flex items-center justify-between mb-3">
          <span className={`font-medium ${isLargeTarget ? 'text-lg' : ''}`}>
            Total
          </span>
          <span 
            className={`font-bold ${isEpaper ? 'text-foreground' : 'text-primary'} ${isLargeTarget ? 'text-2xl' : 'text-xl'}`}
            aria-live="polite"
          >
            ₹{cartTotal}
          </span>
        </div>
        
        <button
          onClick={() => {
            if (isHearing && 'vibrate' in navigator) {
              navigator.vibrate([50, 30, 50, 30, 100]);
            }
            navigate('/checkout');
          }}
          className={`
            w-full ${isLargeTarget ? 'touch-target-large text-xl' : 'touch-target text-lg'}
            flex items-center justify-center rounded-xl font-bold
            ${isEpaper 
              ? 'bg-foreground text-background border-2 border-foreground' 
              : isHearing
                ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90'
                : 'bg-primary text-primary-foreground hover:bg-primary/90'
            }
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
            active:scale-95 transition-transform
          `}
          aria-label={`Proceed to checkout. Total amount: ${cartTotal} rupees`}
        >
          Pay ₹{cartTotal}
        </button>
      </div>
      
      <BottomNav />
    </div>
  );
}
