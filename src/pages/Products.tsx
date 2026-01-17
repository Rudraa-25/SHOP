import React from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { SkipLink } from '../components/SkipLink';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { Vibrate } from 'lucide-react';

export default function Products() {
  const { mode } = useAccessibility();
  
  const isEpaper = mode === 'vision';
  const isLargeTarget = mode === 'vision' || mode === 'motor';
  const isCognitive = mode === 'cognitive';
  const isHearing = mode === 'hearing';

  // Group products by category for cognitive mode
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="h-full flex flex-col">
      <SkipLink />
      <Header title="Products" showBack={true} showCart={true} />
      
      <main 
        id="main-content" 
        className="flex-1 overflow-y-auto pb-28 px-5 py-4"
        role="main"
      >
        <h2 className="sr-only">Available Products</h2>
        
        {/* Hearing Mode Helper Banner */}
        {isHearing && (
          <div 
            className="mb-4 p-3 bg-mode-hearing/20 border-2 border-mode-hearing rounded-xl"
            role="status"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-mode-hearing flex items-center justify-center flex-shrink-0">
                <Vibrate className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-medium">
                <strong>Vibration ON:</strong> Feel a buzz when adding items
              </p>
            </div>
          </div>
        )}
        
        {isCognitive ? (
          // Cognitive Mode: Grouped by category
          <div className="space-y-6">
            {categories.map(category => (
              <section key={category} aria-labelledby={`category-${category}`}>
                <h3 
                  id={`category-${category}`}
                  className={`
                    font-bold mb-3 px-2
                    ${isLargeTarget ? 'text-xl' : 'text-lg'}
                  `}
                >
                  {category}
                </h3>
                <div className="space-y-3">
                  {products
                    .filter(p => p.category === category)
                    .map(product => (
                      <ProductCard key={product.id} {...product} />
                    ))
                  }
                </div>
              </section>
            ))}
          </div>
        ) : (
          // Standard/Other Modes: Simple list
          <div className="space-y-4">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                {...product} 
              />
            ))}
          </div>
        )}
      </main>
      
      <BottomNav />
    </div>
  );
}
