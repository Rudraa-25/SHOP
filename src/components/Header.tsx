import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  showCart?: boolean;
}

export function Header({ title, showBack = false, showCart = true }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, mode } = useAccessibility();
  
  const isEpaper = mode === 'vision';
  const isHearing = mode === 'hearing';
  const isLargeTarget = mode === 'vision' || mode === 'motor';

  return (
    <header 
      className={`
        sticky top-0 z-40 px-5 py-4 flex items-center justify-between
        ${isEpaper 
          ? 'bg-background border-b-2 border-foreground' 
          : 'bg-background/95 backdrop-blur-sm border-b border-border'
        }
      `}
      role="banner"
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className={`
              touch-target flex items-center justify-center rounded-xl
              ${isEpaper 
                ? 'bg-foreground text-background border-2 border-foreground' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
              active:scale-95 transition-transform
            `}
            aria-label="Go back to previous page"
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={2.5} />
          </button>
        )}
        
        <h1 className={`
          font-bold text-foreground
          ${isLargeTarget ? 'text-2xl' : 'text-xl'}
        `}>
          {title}
        </h1>
      </div>

      {showCart && location.pathname !== '/cart' && (
        <button
          onClick={() => navigate('/cart')}
          className={`
            touch-target flex items-center justify-center rounded-xl relative
            ${isEpaper 
              ? 'bg-foreground text-background border-2 border-foreground' 
              : isHearing
                ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90'
                : 'bg-primary text-primary-foreground hover:bg-primary/90'
            }
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
            active:scale-95 transition-transform
          `}
          aria-label={`Shopping cart, ${cartCount} items`}
        >
          <ShoppingCart className="w-6 h-6" strokeWidth={2.5} />
          {cartCount > 0 && (
            <span 
              className={`
                absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                ${isEpaper 
                  ? 'bg-background text-foreground border-2 border-foreground' 
                  : isHearing
                    ? 'bg-warning text-warning-foreground'
                    : 'bg-destructive text-destructive-foreground'
                }
              `}
              aria-hidden="true"
            >
              {cartCount}
            </span>
          )}
        </button>
      )}
    </header>
  );
}
