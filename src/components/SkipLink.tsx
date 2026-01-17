import React from 'react';

export function SkipLink() {
  return (
    <a 
      href="#main-content" 
      className="skip-link"
      tabIndex={0}
    >
      Skip to main content
    </a>
  );
}
