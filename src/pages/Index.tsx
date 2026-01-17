import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { ModeSelector } from '../components/ModeSelector';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { SkipLink } from '../components/SkipLink';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();
  const { mode } = useAccessibility();
  
  const isEpaper = mode === 'vision';
  const isLargeTarget = mode === 'vision' || mode === 'motor';
  const isHearing = mode === 'hearing';

  return (
    <div className="h-full flex flex-col">
      <SkipLink />
      <Header title="GroceryGo" showCart={true} />
      
      <main 
        id="main-content" 
        className="flex-1 overflow-y-auto pb-28"
        role="main"
      >
        {/* Hero Section */}
        <section 
          className={`
            px-5 py-8 text-center
            ${isEpaper 
              ? 'bg-foreground text-background' 
              : 'bg-gradient-to-br from-primary/10 to-accent/10'
            }
          `}
          aria-labelledby="hero-heading"
        >
          <div 
            className={`
              w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center
              ${isEpaper ? 'bg-background border-2 border-background' : 'bg-primary'}
            `}
            aria-hidden="true"
          >
            <ShoppingBag 
              className={`w-10 h-10 ${isEpaper ? 'text-foreground' : 'text-primary-foreground'}`} 
              strokeWidth={2} 
            />
          </div>
          
          <h2 
            id="hero-heading"
            className={`
              font-bold mb-2
              ${isLargeTarget ? 'text-3xl' : 'text-2xl'}
              ${isEpaper ? 'text-background' : 'text-foreground'}
            `}
          >
            Welcome to GroceryGo
          </h2>
          
          <p className={`
            mb-6
            ${isLargeTarget ? 'text-lg' : 'text-base'}
            ${isEpaper ? 'text-background/80' : 'text-muted-foreground'}
          `}>
            Accessible grocery shopping for everyone
          </p>
          
          <button
            onClick={() => {
              if (isHearing && 'vibrate' in navigator) {
                navigator.vibrate([30, 20, 30]);
              }
              navigate('/products');
            }}
            className={`
              ${isLargeTarget ? 'touch-target-large px-8 text-lg' : 'touch-target px-6'}
              inline-flex items-center justify-center gap-2 rounded-xl font-semibold
              ${isEpaper 
                ? 'bg-background text-foreground border-2 border-background' 
                : isHearing
                  ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
              animate-scale-in active:scale-95 transition-transform
            `}
            aria-label="Start shopping for groceries"
          >
            Start Shopping
            <ArrowRight className={`${isLargeTarget ? 'w-6 h-6' : 'w-5 h-5'}`} />
          </button>
        </section>
        
        {/* Mode Selector */}
        <ModeSelector />
        
        {/* WCAG Compliance Badge */}
        <section 
          className="px-5 py-4"
          aria-labelledby="wcag-heading"
        >
          <div 
            className={`
              p-4 rounded-xl
              ${isEpaper 
                ? 'bg-card border-2 border-foreground' 
                : 'bg-secondary border border-border'
              }
            `}
          >
            <h3 
              id="wcag-heading"
              className={`font-bold mb-2 ${isLargeTarget ? 'text-lg' : 'text-base'}`}
            >
              ✓ WCAG 2.1 AA Compliant
            </h3>
            <ul className={`space-y-1 ${isLargeTarget ? 'text-base' : 'text-sm'} text-muted-foreground`}>
              <li>• 4.5:1+ contrast ratio</li>
              <li>• 48×48px touch targets</li>
              <li>• Full keyboard navigation</li>
              <li>• Screen reader optimized</li>
              {isHearing && <li>• <strong>Vibration feedback active</strong></li>}
            </ul>
          </div>
        </section>
      </main>
      
      <BottomNav />
    </div>
  );
}
