import React from 'react';

const FoodIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 3v18h14V3M5 3a2 2 0 012-2h10a2 2 0 012 2M5 3a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2m-9 6h4m-4 4h4m-4 4h4"
    />
     <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2-2 2 2" />
  </svg>
);

export default FoodIcon;
