import React from 'react';

// Project visual SVG components for case study cards

export const AIInterfaceIcon = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="project-icon ai-icon">
    <defs>
      <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
        <stop offset="100%" stopColor="#5b7bff" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    {/* Floating card representation */}
    <rect x="30" y="30" width="70" height="50" rx="8" fill="url(#aiGrad)" opacity="0.2" stroke="url(#aiGrad)" strokeWidth="2" />
    <rect x="50" y="60" width="70" height="50" rx="8" fill="url(#aiGrad)" opacity="0.3" stroke="url(#aiGrad)" strokeWidth="2" />
    <rect x="70" y="90" width="70" height="50" rx="8" fill="url(#aiGrad)" opacity="0.4" stroke="url(#aiGrad)" strokeWidth="2" />
    {/* Neon accent */}
    <circle cx="140" cy="50" r="6" fill="#ec4899" opacity="0.8" />
  </svg>
);

export const GlobeIcon = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="project-icon globe-icon">
    <defs>
      <linearGradient id="globeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    {/* Globe outline */}
    <circle cx="100" cy="100" r="60" fill="url(#globeGrad)" opacity="0.15" stroke="url(#globeGrad)" strokeWidth="2" />
    {/* Data points */}
    <circle cx="80" cy="70" r="3" fill="#fbbf24" opacity="0.9" />
    <circle cx="120" cy="85" r="3" fill="#fbbf24" opacity="0.9" />
    <circle cx="70" cy="110" r="3" fill="#f97316" opacity="0.8" />
    <circle cx="130" cy="120" r="3" fill="#f97316" opacity="0.8" />
    {/* Connection lines */}
    <line x1="80" y1="70" x2="120" y2="85" stroke="url(#globeGrad)" strokeWidth="1.5" opacity="0.5" />
    <line x1="120" y1="85" x2="130" y2="120" stroke="url(#globeGrad)" strokeWidth="1.5" opacity="0.5" />
  </svg>
);

export const VaultIcon = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="project-icon vault-icon">
    <defs>
      <linearGradient id="vaultGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#5b7bff" stopOpacity="1" />
        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    {/* Vault door */}
    <rect x="40" y="40" width="120" height="120" rx="12" fill="url(#vaultGrad)" opacity="0.2" stroke="url(#vaultGrad)" strokeWidth="2.5" />
    {/* Lock mechanism */}
    <circle cx="100" cy="100" r="20" fill="none" stroke="url(#vaultGrad)" strokeWidth="2" opacity="0.8" />
    <circle cx="100" cy="100" r="12" fill="none" stroke="url(#vaultGrad)" strokeWidth="1.5" opacity="0.6" />
    {/* Data streams */}
    <path d="M 60 70 Q 70 80, 80 90" stroke="url(#vaultGrad)" strokeWidth="1.5" fill="none" opacity="0.6" />
    <path d="M 140 70 Q 130 80, 120 90" stroke="url(#vaultGrad)" strokeWidth="1.5" fill="none" opacity="0.6" />
  </svg>
);
