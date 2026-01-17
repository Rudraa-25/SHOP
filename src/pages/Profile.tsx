import React from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { SkipLink } from '../components/SkipLink';
import { ModeSelector } from '../components/ModeSelector';
import { User, Settings, HelpCircle, Shield } from 'lucide-react';

export default function Profile() {
  const { mode } = useAccessibility();
  
  const isEpaper = mode === 'vision';
  const isLargeTarget = mode === 'vision' || mode === 'motor';
  const isHearing = mode === 'hearing';

  const menuItems = [
    { icon: User, label: 'Account Settings', description: 'Manage your profile' },
    { icon: Settings, label: 'Preferences', description: 'App customization' },
    { icon: HelpCircle, label: 'Help & Support', description: 'Get assistance' },
    { icon: Shield, label: 'Accessibility', description: 'Manage access features' },
  ];

  const handleMenuClick = () => {
    if (isHearing && 'vibrate' in navigator) {
      navigator.vibrate(25);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <SkipLink />
      <Header title="Profile" showBack={false} showCart={true} />
      
      <main 
        id="main-content" 
        className="flex-1 overflow-y-auto pb-28 px-5 py-4"
        role="main"
      >
        {/* User Card */}
        <section 
          className={`
            ${isEpaper 
              ? 'bg-card border-2 border-foreground' 
              : 'bg-card border border-border shadow-sm'
            }
            rounded-xl p-4 mb-6
          `}
          aria-labelledby="user-heading"
        >
          <div className="flex items-center gap-4">
            <div 
              className={`
                w-16 h-16 rounded-full flex items-center justify-center
                ${isEpaper ? 'bg-foreground' : 'bg-primary'}
              `}
              aria-hidden="true"
            >
              <User 
                className={`w-8 h-8 ${isEpaper ? 'text-background' : 'text-primary-foreground'}`} 
              />
            </div>
            <div>
              <h2 
                id="user-heading"
                className={`font-bold ${isLargeTarget ? 'text-xl' : 'text-lg'}`}
              >
                Guest User
              </h2>
              <p className={`text-muted-foreground ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                Welcome to GroceryGo
              </p>
            </div>
          </div>
        </section>
        
        {/* Menu Items */}
        <section aria-label="Profile menu">
          <ul className="space-y-2" role="list">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <button
                    onClick={handleMenuClick}
                    className={`
                      w-full flex items-center gap-4 p-4 rounded-xl
                      ${isEpaper 
                        ? 'bg-card border-2 border-foreground hover:bg-foreground hover:text-background' 
                        : isHearing
                          ? 'bg-card border border-border hover:bg-mode-hearing/10 hover:border-mode-hearing'
                          : 'bg-card border border-border hover:bg-muted'
                      }
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                      touch-target transition-all active:scale-[0.98]
                    `}
                    aria-label={`${item.label}: ${item.description}`}
                  >
                    <div 
                      className={`
                        w-12 h-12 rounded-xl flex items-center justify-center
                        ${isEpaper ? 'bg-foreground' : 'bg-secondary'}
                      `}
                      aria-hidden="true"
                    >
                      <Icon 
                        className={`w-6 h-6 ${isEpaper ? 'text-background' : 'text-secondary-foreground'}`} 
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <span className={`font-semibold block ${isLargeTarget ? 'text-lg' : ''}`}>
                        {item.label}
                      </span>
                      <span className={`text-muted-foreground ${isLargeTarget ? 'text-base' : 'text-sm'}`}>
                        {item.description}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
        
        {/* Mode Selector in Profile */}
        <div className="mt-6">
          <ModeSelector />
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
}
