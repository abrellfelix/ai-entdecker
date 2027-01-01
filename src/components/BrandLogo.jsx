import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 192 192"
      role="img"
      aria-label="AI-Entdecker Logo"
      className={className}
    >
      <defs>
        <linearGradient id="ae-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d7377" />
          <stop offset="100%" stopColor="#094f52" />
        </linearGradient>
        <linearGradient id="ae-amber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <rect width="192" height="192" rx="44" fill="url(#ae-bg)" />
      <circle cx="96" cy="96" r="62" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="4" />
      <circle
        cx="96"
        cy="96"
        r="46"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="2"
        strokeDasharray="6 8"
      />
      <path
        d="M96 36 L112 80 L156 96 L112 112 L96 156 L80 112 L36 96 L80 80 Z"
        fill="#faf8f5"
        opacity="0.96"
      />
      <path
        d="M96 52 L106 86 L140 96 L106 106 L96 140 L86 106 L52 96 L86 86 Z"
        fill="url(#ae-amber)"
        opacity="0.22"
      />
      <polygon points="96,42 108,96 96,90 84,96" fill="url(#ae-amber)" />
      <circle cx="96" cy="96" r="9" fill="#0d7377" stroke="#faf8f5" strokeWidth="4" />
    </svg>
  );
}
