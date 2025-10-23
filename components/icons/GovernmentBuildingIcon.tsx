import React from 'react';

const GovernmentBuildingIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V10.722a2 2 0 01.526-1.408l4-5.333a2 2 0 013.048 0l4 5.333A2 2 0 0119 10.722V21M9 21v-6a2 2 0 012-2h2a2 2 0 012 2v6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 11h16" />
  </svg>
);

export default GovernmentBuildingIcon;
