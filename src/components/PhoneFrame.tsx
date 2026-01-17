import React, { ReactNode } from 'react';

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-4">
      {/* iPhone 14 Frame */}
      <div 
        className="relative bg-foreground rounded-[3rem] p-3 shadow-2xl"
        style={{ width: '430px', height: '932px' }}
        role="application"
        aria-label="GroceryGo Mobile App"
      >
        {/* Dynamic Island */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-foreground rounded-full z-50" />
        
        {/* Screen */}
        <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative">
          {/* Status Bar */}
          <div className="h-14 flex items-end justify-between px-8 pb-1 text-xs font-medium text-foreground">
            <span aria-hidden="true">9:41</span>
            <div className="flex items-center gap-1" aria-hidden="true">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3C8.5 3 5.5 4.6 3.6 7.2L2 5.6V11h5.4l-2.3-2.3C6.5 6.5 9.1 5 12 5c4.4 0 8 3.6 8 8s-3.6 8-8 8c-3.5 0-6.5-2.3-7.6-5.5l-1.9.6C3.8 19.9 7.6 23 12 23c5.5 0 10-4.5 10-10S17.5 3 12 3z"/>
              </svg>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
              </svg>
              <div className="flex items-center">
                <div className="w-6 h-3 border border-current rounded-sm relative">
                  <div className="absolute inset-0.5 bg-current rounded-sm" style={{ width: '80%' }} />
                </div>
              </div>
            </div>
          </div>
          
          {/* App Content */}
          <div className="h-[calc(100%-3.5rem)] overflow-hidden">
            {children}
          </div>
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/30 rounded-full" aria-hidden="true" />
      </div>
    </div>
  );
}
