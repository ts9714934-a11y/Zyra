import React from 'react';

const StethoscopeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.8 4.879A2.5 2.5 0 104.5 8.121M16.2 4.879A2.5 2.5 0 1119.5 8.121" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 21v-4m2 4v-4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 17a5 5 0 00-5-5H3.055a1 1 0 00-.97.733L.002 20.33a1 1 0 00.998 1.27h21.996a1 1 0 00.998-1.27L20.918 12.733A1 1 0 0019.945 12H17a5 5 0 00-5 5z" />
  </svg>
);

export default StethoscopeIcon;
