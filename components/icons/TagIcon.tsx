import React from 'react';

const TagIcon: React.FC<{ className?: string }> = ({ className }) => (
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
      d="M7 7h.01M7 3h5c.53 0 1.04.21 1.41.59L19 9l-7 7-6-6z"
    />
     <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21.354l-9.354-9.354A5 5 0 012 8.5V5a2 2 0 012-2h3.5a5 5 0 013.536 1.464L21 15.464l-9.536 5.89z"
    />
  </svg>
);

export default TagIcon;
