import React from 'react';

// SVG-based visual components for About cards
// These are lightweight, responsive, and maintain the cinematic aesthetic

export const EngineerIcon = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="about-icon engineer-icon">
    <defs>
      <linearGradient id="engineerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
        <stop offset="100%" stopColor="#5b7bff" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    {/* Interconnected nodes visualization */}
    <circle cx="50" cy="50" r="6" fill="url(#engineerGrad)" />
    <circle cx="150" cy="50" r="6" fill="url(#engineerGrad)" />
    <circle cx="100" cy="140" r="6" fill="url(#engineerGrad)" />
    <circle cx="50" cy="150" r="6" fill="url(#engineerGrad)" />
    <circle cx="150" cy="150" r="6" fill="url(#engineerGrad)" />
    {/* Connection lines */}
    <line x1="50" y1="50" x2="150" y2="50" stroke="url(#engineerGrad)" strokeWidth="2" opacity="0.6" />
    <line x1="50" y1="50" x2="100" y2="140" stroke="url(#engineerGrad)" strokeWidth="2" opacity="0.5" />
    <line x1="150" y1="50" x2="100" y2="140" stroke="url(#engineerGrad)" strokeWidth="2" opacity="0.5" />
    <line x1="100" y1="140" x2="50" y2="150" stroke="url(#engineerGrad)" strokeWidth="2" opacity="0.6" />
    <line x1="100" y1="140" x2="150" y2="150" stroke="url(#engineerGrad)" strokeWidth="2" opacity="0.6" />
    <line x1="50" y1="150" x2="150" y2="150" stroke="url(#engineerGrad)" strokeWidth="2" opacity="0.4" />
    {/* Center glow */}
    <circle cx="100" cy="100" r="25" fill="none" stroke="url(#engineerGrad)" strokeWidth="1.5" opacity="0.3" />
  </svg>
);

export const ProblemSolverIcon = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="about-icon problem-solver-icon">
    <defs>
      <linearGradient id="solverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#5b7bff" stopOpacity="1" />
        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {/* Flowing algorithmic lines */}
    <path d="M 40 100 Q 80 60, 120 80 T 180 100" stroke="url(#solverGrad)" strokeWidth="2.5" fill="none" opacity="0.8" filter="url(#glow)" />
    <path d="M 30 140 Q 70 110, 110 130 T 170 150" stroke="url(#solverGrad)" strokeWidth="2" fill="none" opacity="0.6" />
    <path d="M 50 50 Q 100 70, 150 60" stroke="url(#solverGrad)" strokeWidth="1.5" fill="none" opacity="0.5" />
    {/* Glowing points */}
    <circle cx="40" cy="100" r="4" fill="#06b6d4" opacity="0.9" filter="url(#glow)" />
    <circle cx="120" cy="80" r="3" fill="#5b7bff" opacity="0.8" />
    <circle cx="110" cy="130" r="3.5" fill="#06b6d4" opacity="0.85" filter="url(#glow)" />
    <circle cx="170" cy="150" r="2.5" fill="#5b7bff" opacity="0.7" />
  </svg>
);

export const CreativeIcon = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="about-icon creative-icon">
    <defs>
      <linearGradient id="creativeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="1" />
        <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#ec4899" stopOpacity="0.5" />
      </linearGradient>
      <filter id="dramaticLight">
        <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {/* Artistic light beams */}
    <polygon points="100,20 180,180 20,180" fill="url(#creativeGrad)" opacity="0.15" />
    <path d="M 100 40 L 160 160" stroke="url(#creativeGrad)" strokeWidth="2" opacity="0.7" filter="url(#dramaticLight)" />
    <path d="M 100 40 L 40 160" stroke="url(#creativeGrad)" strokeWidth="2" opacity="0.7" filter="url(#dramaticLight)" />
    <path d="M 70 60 Q 100 90, 130 60" stroke="url(#creativeGrad)" strokeWidth="1.5" fill="none" opacity="0.5" />
    {/* Soft warm highlights */}
    <circle cx="100" cy="80" r="12" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.4" />
    <circle cx="100" cy="100" r="20" fill="none" stroke="url(#creativeGrad)" strokeWidth="1" opacity="0.3" />
  </svg>
);
