import React from 'react';

const SkipNavigation = () => {
  return (
    <div className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-[10001] focus:bg-green focus:text-white focus:p-4 focus:rounded-br-md">
      <a 
        href="#main-content" 
        className="focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green"
        aria-label="Skip to main content"
      >
        Skip to main content
      </a>
      <a 
        href="#navigation" 
        className="ml-4 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green"
        aria-label="Skip to navigation"
      >
        Skip to navigation
      </a>
    </div>
  );
};

export default SkipNavigation;