import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Header } from '../components/Header';
import { SkipLink } from '../components/SkipLink';
import { CheckCircle, CreditCard, Truck, AlertCircle, Vibrate } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const { mode, cart, cartTotal, clearCart, announceToScreenReader } = useAccessibility();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  const isEpaper = mode === 'vision';
  const isLargeTarget = mode === 'vision' || mode === 'motor';
  const isCognitive = mode === 'cognitive';
  const isHearing = mode === 'hearing';

  const handlePayment = async () => {
    setIsProcessing(true);
    announceToScreenReader('Processing payment, please wait');
    
    // Vibration pattern for processing
    if (isHearing && 'vibrate' in navigator) {
      navigator.vibrate([100, 100, 100, 100, 100]);
    }
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setIsComplete(true);
    
    // Success vibration pattern
    if (isHearing && 'vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 400]);
    }
    
    announceToScreenReader('Payment successful! Order confirmed.');
    clearCart();
  };

  if (isComplete) {
    return (
      <div className="h-full flex flex-col">
        <SkipLink />
        <Header title="Order Confirmed" showBack={false} showCart={false} />
        
        <main 
          id="main-content" 
          className="flex-1 flex flex-col items-center justify-center px-5"
          role="main"
        >
          <div 
            className={`
              w-28 h-28 rounded-full flex items-center justify-center mb-6
              ${isEpaper ? 'bg-foreground border-4 border-foreground' : 'bg-success'}
              animate-scale-in
            `}
            aria-hidden="true"
          >
            <CheckCircle 
              className={`w-16 h-16 ${isEpaper ? 'text-background' : 'text-success-foreground'}`} 
              strokeWidth={2.5}
            />
          </div>
          
          <h2 
            className={`font-bold text-center mb-2 ${isLargeTarget ? 'text-3xl' : 'text-2xl'}`}
            role="alert"
          >
            {isCognitive ? 'Done!' : 'Order Confirmed!'}
          </h2>
          
          <p className={`text-muted-foreground text-center mb-6 ${isLargeTarget ? 'text-lg' : ''}`}>
            {isCognitive 
              ? 'Your items will arrive soon' 
              : 'Thank you for shopping with GroceryGo.'
            }
          </p>
          
          {isHearing && (
            <div 
              className="w-full p-6 bg-success border-4 border-success rounded-2xl mb-6 text-center animate-scale-in"
              role="alert"
            >
              <div className="flex flex-col items-center gap-2">
                <CheckCircle className="w-12 h-12 text-success-foreground" strokeWidth={3} />
                <span className="text-success-foreground font-bold text-xl">
                  ✓ PAYMENT SUCCESSFUL ✓
                </span>
                <span className="text-success-foreground/90">
                  Your phone vibrated to confirm
                </span>
              </div>
            </div>
          )}
          
          <button
            onClick={() => navigate('/')}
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
            Back to Home
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <SkipLink />
      <Header title="Checkout" showBack={true} showCart={false} />
      
      <main 
        id="main-content" 
        className="flex-1 overflow-y-auto pb-8 px-5 py-4"
        role="main"
      >
        {/* Order Summary */}
        <section 
          className={`
            ${isEpaper 
              ? 'bg-card border-2 border-foreground' 
              : 'bg-card border border-border shadow-sm'
            }
            rounded-xl p-4 mb-4
          `}
          aria-labelledby="order-summary-heading"
        >
          <h2 
            id="order-summary-heading"
            className={`font-bold mb-3 ${isLargeTarget ? 'text-xl' : 'text-lg'}`}
          >
            Order Summary
          </h2>
          
          <ul className="space-y-2 mb-4" role="list">
            {cart.map(item => (
              <li key={item.id} className="flex justify-between">
                <span className={`${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                  {item.name} × {item.quantity}
                </span>
                <span className={`font-semibold ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                  ₹{item.price * item.quantity}
                </span>
              </li>
            ))}
          </ul>
          
          <div 
            className={`
              pt-3 border-t flex justify-between items-center
              ${isEpaper ? 'border-foreground' : 'border-border'}
            `}
          >
            <span className={`font-bold ${isLargeTarget ? 'text-xl' : 'text-lg'}`}>
              Total
            </span>
            <span 
              className={`font-bold ${isEpaper ? 'text-foreground' : 'text-primary'} ${isLargeTarget ? 'text-2xl' : 'text-xl'}`}
              aria-live="polite"
            >
              ₹{cartTotal}
            </span>
          </div>
        </section>
        
        {/* Delivery Info */}
        <section 
          className={`
            ${isEpaper 
              ? 'bg-card border-2 border-foreground' 
              : 'bg-card border border-border shadow-sm'
            }
            rounded-xl p-4 mb-4
          `}
          aria-labelledby="delivery-heading"
        >
          <div className="flex items-center gap-3 mb-3">
            <div 
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                ${isEpaper ? 'bg-foreground' : 'bg-secondary'}
              `}
              aria-hidden="true"
            >
              <Truck 
                className={`w-6 h-6 ${isEpaper ? 'text-background' : 'text-secondary-foreground'}`} 
              />
            </div>
            <div>
              <h2 
                id="delivery-heading"
                className={`font-bold ${isLargeTarget ? 'text-lg' : ''}`}
              >
                Delivery Address
              </h2>
              <p className={`text-muted-foreground ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                123 Main Street, City
              </p>
            </div>
          </div>
        </section>
        
        {/* Payment Method */}
        <section 
          className={`
            ${isEpaper 
              ? 'bg-card border-2 border-foreground' 
              : 'bg-card border border-border shadow-sm'
            }
            rounded-xl p-4 mb-6
          `}
          aria-labelledby="payment-heading"
        >
          <div className="flex items-center gap-3">
            <div 
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                ${isEpaper ? 'bg-foreground' : 'bg-secondary'}
              `}
              aria-hidden="true"
            >
              <CreditCard 
                className={`w-6 h-6 ${isEpaper ? 'text-background' : 'text-secondary-foreground'}`} 
              />
            </div>
            <div>
              <h2 
                id="payment-heading"
                className={`font-bold ${isLargeTarget ? 'text-lg' : ''}`}
              >
                Payment Method
              </h2>
              <p className={`text-muted-foreground ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                Cash on Delivery
              </p>
            </div>
          </div>
        </section>
        
        {/* Hearing Mode Notice */}
        {isHearing && (
          <div 
            className="p-4 bg-mode-hearing/20 border-2 border-mode-hearing rounded-xl mb-4"
            role="alert"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-mode-hearing flex items-center justify-center flex-shrink-0">
                <Vibrate className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-foreground">
                  Vibration Feedback Enabled
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  • Short pulse = button pressed<br />
                  • Rhythmic pattern = processing<br />
                  • Long buzz = payment success
                </p>
              </div>
            </div>
          </div>
        )}
        
        {/* Pay Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`
            w-full ${isLargeTarget ? 'touch-target-large text-xl' : 'touch-target text-lg'}
            flex items-center justify-center rounded-xl font-bold
            ${isEpaper 
              ? 'bg-foreground text-background border-2 border-foreground disabled:opacity-50' 
              : isHearing
                ? 'bg-mode-hearing text-white hover:bg-mode-hearing/90 disabled:opacity-50'
                : 'bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50'
            }
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
            ${isProcessing ? 'animate-pulse-gentle' : 'active:scale-95'}
            transition-transform
          `}
          aria-label={isProcessing ? 'Processing payment' : `Pay ${cartTotal} rupees`}
          aria-busy={isProcessing}
        >
          {isProcessing ? (
            <>
              <span className="mr-2">Processing...</span>
              <div 
                className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"
                aria-hidden="true"
              />
            </>
          ) : (
            `Pay ₹${cartTotal}`
          )}
        </button>
      </main>
    </div>
  );
}
