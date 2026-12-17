import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BRAND_LOGO_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <defs>
    <linearGradient id="bgGrad" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0EA5E9"/>
      <stop offset="52%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#0B1628"/>
    </linearGradient>
    <linearGradient id="archGrad" x1="28" y1="96" x2="100" y2="26" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="55%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#7DD3FC"/>
    </linearGradient>
    <linearGradient id="cubeGrad" x1="48" y1="42" x2="84" y2="86" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <rect x="6" y="6" width="116" height="116" rx="32" fill="url(#bgGrad)" stroke="#BAE6FD" stroke-opacity="0.55" stroke-width="3"/>
  <path d="M32 88 C32 48, 52 28, 64 28 C76 28, 96 48, 96 88" stroke="url(#archGrad)" stroke-width="10" stroke-linecap="round"/>
  <path d="M44 90 C44 62, 54 46, 64 46 C74 46, 84 62, 84 90" stroke="#E0F2FE" stroke-opacity="0.6" stroke-width="4" stroke-linecap="round"/>
  <polygon points="64,52 80,62 80,80 64,90 48,80 48,62" fill="url(#cubeGrad)" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M64 52 L64 90 M48 62 L64 71 L80 62" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="93" cy="37" r="6" fill="#38BDF8"/>
</svg>`;

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 38, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logoBgGrad" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="52%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0B1628" />
        </linearGradient>
        <linearGradient id="logoArchGrad" x1="28" y1="96" x2="100" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <linearGradient id="logoCubeGrad" x1="48" y1="42" x2="84" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <rect
        x="6"
        y="6"
        width="116"
        height="116"
        rx="32"
        fill="url(#logoBgGrad)"
        stroke="#BAE6FD"
        strokeOpacity="0.55"
        strokeWidth="3"
      />
      <path
        d="M32 88 C32 48, 52 28, 64 28 C76 28, 96 48, 96 88"
        stroke="url(#logoArchGrad)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M44 90 C44 62, 54 46, 64 46 C74 46, 84 62, 84 90"
        stroke="#E0F2FE"
        strokeOpacity="0.6"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <polygon
        points="64,52 80,62 80,80 64,90 48,80 48,62"
        fill="url(#logoCubeGrad)"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M64 52 L64 90 M48 62 L64 71 L80 62"
        stroke="#FFFFFF"
        strokeOpacity="0.88"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="93" cy="37" r="6" fill="#38BDF8" />
    </svg>
  );
};
