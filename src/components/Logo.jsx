import React from 'react';

// Monogram "M" logo built from geometric lines — personal brand symbol.
const Logo = ({ size = 24, glow = true }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: glow ? 'drop-shadow(0 0 6px rgba(6,182,212,0.4))' : 'none' }}
  >
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#06b6d4', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#5b7bff', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <polyline
      points="4,28 4,4 16,18 28,4 28,28"
      stroke="url(#logoGrad)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Logo;
