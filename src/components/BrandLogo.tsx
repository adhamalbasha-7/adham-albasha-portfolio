import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-9 h-9' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill="#101B35"
        stroke="#2878D0"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        className="transition-colors duration-200 group-hover:stroke-[#2878D0]"
      />
      {/* Letter A */}
      <path
        d="M7.5 26L13 10L17.5 26"
        stroke="#E8EDF5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 21H15.8"
        stroke="#2878D0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Letter B */}
      <path
        d="M19.5 10V26"
        stroke="#2878D0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M19.5 10H24.2C26.2 10 27.6 11.2 27.6 13.1C27.6 14.9 26.2 16.1 24.2 16.1H19.5"
        stroke="#E8EDF5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 16.1H24.8C27 16.1 28.5 17.4 28.5 19.6C28.5 21.8 27 23.2 24.8 23.2H19.5"
        stroke="#E8EDF5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
