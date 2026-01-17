import React, { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Plus, Minus, Volume2 } from 'lucide-react';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  description: string;
}

export function ProductCard({ id, name, price, unit, image, description }: ProductCardProps) {
  const { mode, cart, addToCart, updateQuantity, announceToScreenReader } = useAccessibility();
  const [flashFeedback, setFlashFeedback] = useState(false);
  
  const cartItem = cart.find(item => item.id === id);
  const quantity = cartItem?.quantity || 0;
  
  const isEpaper = mode === 'vision';
  const isLargeTarget = mode === 'vision' || mode === 'motor';
  const isCognitive = mode === 'cognitive';
  const isHearing = mode === 'hearing';

  // Trigger visual flash for hearing mode
  const triggerFlash = () => {
    if (isHearing) {
      setFlashFeedback(true);
      setTimeout(() => setFlashFeedback(false), 400);
    }
  };

  const handleAdd = () => {
    addToCart({ id, name, price, image, unit });
    triggerFlash();
  };

  const handleIncrease = () => {
    updateQuantity(id, quantity + 1);
    triggerFlash();
    announceToScreenReader(`${name} quantity increased to ${quantity + 1}`);
  };

  const handleDecrease = () => {
    updateQuantity(id, quantity - 1);
    triggerFlash();
    if (quantity - 1 > 0) {
      announceToScreenReader(`${name} quantity decreased to ${quantity - 1}`);
    }
  };

  const speakProduct = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `${name}. ${description}. Price: ${price} rupees per ${unit}`
      );
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <article 
      className={`
        ${isEpaper 
          ? 'bg-card border-2 border-foreground' 
          : isHearing && flashFeedback
            ? 'bg-card border-2 border-mode-hearing shadow-lg hearing-success-flash'
            : 'bg-card border border-border shadow-sm'
        }
        rounded-2xl overflow-hidden animate-slide-up transition-all duration-200
      `}
      role="article"
      aria-labelledby={`product-${id}-name`}
    >
      <div className="flex gap-4 p-4">
        {/* Product Image */}
        <div 
          className={`
            w-24 h-24 rounded-xl overflow-hidden flex-shrink-0
            ${isEpaper ? 'border-2 border-foreground grayscale' : 'bg-muted'}
          `}
        >
          <img 
            src={image} 
            alt={`${name} - ${description}`}
            className={`w-full h-full object-cover ${isEpaper ? 'grayscale contrast-125' : ''}`}
            loading="lazy"
          />
        </div>
        
        {/* Product Info */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <h3 
              id={`product-${id}-name`}
              className={`
                font-bold text-foreground truncate
                ${isLargeTarget ? 'text-xl' : 'text-lg'}
              `}
            >
              {name}
            </h3>
            
            {!isCognitive && (
              <p className={`text-muted-foreground ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                {description}
              </p>
            )}
            
            <p className={`
              font-bold mt-1
              ${isEpaper ? 'text-foreground' : 'text-primary'}
              ${isLargeTarget ? 'text-xl' : 'text-lg'}
            `}>
              ₹{price}
              <span className={`font-normal text-muted-foreground ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                /{unit}
              </span>
            </p>
          </div>
        </div>
      </div>
      
      {/* Actions Row */}
      <div className={`
        px-4 pb-4 flex items-center gap-3
        ${isHearing ? 'flex-wrap' : ''}
      `}>
        {/* Voice Button for Vision Mode */}
        {(mode === 'vision' || mode === 'cognitive') && (
          <button
            onClick={speakProduct}
            className={`
              touch-target flex items-center justify-center rounded-xl
              ${isEpaper 
                ? 'bg-foreground text-background border-2 border-foreground' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
            `}
            aria-label={`Read aloud: ${name}`}
          >
            <Volume2 className="w-5 h-5" />
          </button>
        )}
        
        {/* Quantity Controls or Add Button */}
        <div className="flex-1 flex justify-end">
          {quantity === 0 ? (
            <button
              onClick={handleAdd}
              className={`
                ${isLargeTarget ? 'touch-target-large px-6' : 'touch-target px-4'}
                flex items-center justify-center gap-2 rounded-xl font-semibold
                ${isEpaper 
                  ? 'bg-foreground text-background border-2 border-foreground' 
                  : isHearing
                    ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90'
                }
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                active:scale-95 transition-transform
              `}
              aria-label={`Add ${name} to cart`}
            >
              <Plus className={`${isLargeTarget ? 'w-6 h-6' : 'w-5 h-5'}`} />
              <span className={isLargeTarget ? 'text-lg' : ''}>
                {isCognitive ? 'ADD' : 'Add to Cart'}
              </span>
            </button>
          ) : (
            <div 
              className={`
                flex items-center gap-2 rounded-xl p-1
                ${isEpaper ? 'bg-foreground' : isHearing ? 'bg-mode-hearing/20 border-2 border-mode-hearing' : 'bg-secondary'}
              `}
              role="group"
              aria-label={`Quantity controls for ${name}`}
            >
              <button
                onClick={handleDecrease}
                className={`
                  ${isLargeTarget ? 'touch-target-large' : 'touch-target'}
                  flex items-center justify-center rounded-lg
                  ${isEpaper 
                    ? 'bg-background text-foreground' 
                    : 'bg-card text-foreground hover:bg-muted'
                  }
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                  active:scale-95 transition-transform
                `}
                aria-label={`Decrease quantity of ${name}`}
              >
                <Minus className={`${isLargeTarget ? 'w-6 h-6' : 'w-5 h-5'}`} strokeWidth={3} />
              </button>
              
              <span 
                className={`
                  ${isLargeTarget ? 'w-12 text-xl' : 'w-10 text-lg'}
                  text-center font-bold
                  ${isEpaper ? 'text-background' : isHearing ? 'text-mode-hearing' : 'text-foreground'}
                `}
                aria-live="polite"
                aria-label={`Quantity: ${quantity}`}
              >
                {quantity}
              </span>
              
              <button
                onClick={handleIncrease}
                className={`
                  ${isLargeTarget ? 'touch-target-large' : 'touch-target'}
                  flex items-center justify-center rounded-lg
                  ${isEpaper 
                    ? 'bg-background text-foreground' 
                    : isHearing
                      ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                  active:scale-95 transition-transform
                `}
                aria-label={`Increase quantity of ${name}`}
              >
                <Plus className={`${isLargeTarget ? 'w-6 h-6' : 'w-5 h-5'}`} strokeWidth={3} />
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Visual Feedback for Hearing Mode */}
      {isHearing && quantity > 0 && (
        <div 
          className={`
            mx-4 mb-4 p-3 rounded-xl text-center font-semibold
            ${flashFeedback 
              ? 'bg-mode-hearing text-white' 
              : 'bg-success/20 border-2 border-success text-success'
            }
            transition-all duration-200
          `}
          role="status"
          aria-live="polite"
        >
          <span className="flex items-center justify-center gap-2">
            <span className="text-xl">✓</span>
            <span>{quantity} in cart • ₹{price * quantity} total</span>
          </span>
        </div>
      )}
    </article>
  );
}
