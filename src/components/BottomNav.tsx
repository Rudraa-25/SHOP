import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Home, ShoppingCart, User } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/cart', label: 'Cart', icon: ShoppingCart },
  { path: '/profile', label: 'Profile', icon: User },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, mode } = useAccessibility();
  
  const isEpaper = mode === 'vision';
  const isHearing = mode === 'hearing';
  const isLargeTarget = mode === 'vision' || mode === 'motor';

  // Vibrate on nav click for hearing mode
  const handleNavClick = (path: string) => {
    if (isHearing && 'vibrate' in navigator) {
      navigator.vibrate(25);
    }
    navigate(path);
  };

  return (
    <nav 
      className={`
        fixed bottom-8 left-1/2 -translate-x-1/2 z-50
        ${isEpaper 
          ? 'bg-background border-2 border-foreground' 
          : 'bg-card border border-border shadow-xl'
        }
        rounded-2xl px-2 py-2
      `}
      role="navigation"
      aria-label="Main navigation"
    >
      <ul className="flex items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          const isCart = item.path === '/cart';
          
          return (
            <li key={item.path}>
              <button
                onClick={() => handleNavClick(item.path)}
                className={`
                  ${isLargeTarget ? 'touch-target-large' : 'touch-target'} 
                  flex flex-col items-center justify-center rounded-xl px-4 relative
                  ${isActive 
                    ? isEpaper 
                      ? 'bg-foreground text-background' 
                      : isHearing
                        ? 'bg-mode-hearing text-white'
                        : 'bg-primary text-primary-foreground'
                    : isEpaper
                      ? 'text-foreground hover:bg-foreground/10'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                  transition-colors active:scale-95
                `}
                aria-label={isCart ? `${item.label}, ${cartCount} items` : item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={`${isLargeTarget ? 'w-7 h-7' : 'w-6 h-6'}`} strokeWidth={2.5} />
                <span className={`${isLargeTarget ? 'text-sm' : 'text-xs'} font-medium mt-0.5`}>
                  {item.label}
                </span>
                
                {isCart && cartCount > 0 && (
                  <span 
                    className={`
                      absolute top-1 right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold
                      ${isEpaper 
                        ? isActive ? 'bg-background text-foreground' : 'bg-foreground text-background'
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
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
