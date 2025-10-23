import React from 'react';

const HammerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.25 7.468l-4.242-4.243a1.5 1.5 0 00-2.122 0l-1.27 1.27a1.5 1.5 0 000 2.121L12 11.25m3.25-3.782l-4.242 4.243L12 15.25m3.25-3.782l.53.531c.39.39.39 1.023 0 1.414l-2.12 2.12a1.5 1.5 0 01-2.122 0l-.531-.531m3.25-3.782l-4.496-4.497" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 10.875L3 16.125l1.5 1.5 5.25-5.25m0 0l1.125 1.125" />
  </svg>
);

export default HammerIcon;
