import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BRAND_LOGO_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <defs>
    <linearGradient id="bgGrad" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6D28D9"/>
      <stop offset="52%" stop-color="#312E81"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <linearGradient id="archGrad" x1="28" y1="96" x2="100" y2="26" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#C4B5FD"/>
      <stop offset="50%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="cubeGrad" x1="48" y1="42" x2="84" y2="86" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <rect x="6" y="6" width="116" height="116" rx="32" fill="url(#bgGrad)" stroke="#A78BFA" stroke-opacity="0.45" stroke-width="3"/>
  <path d="M32 88 C32 48, 52 28, 64 28 C76 28, 96 48, 96 88" stroke="url(#archGrad)" stroke-width="10" stroke-linecap="round"/>
  <path d="M44 90 C44 62, 54 46, 64 46 C74 46, 84 62, 84 90" stroke="#E0E7FF" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round"/>
  <polygon points="64,52 80,62 80,80 64,90 48,80 48,62" fill="url(#cubeGrad)" stroke="#FEF3C7" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M64 52 L64 90 M48 62 L64 71 L80 62" stroke="#FEF3C7" stroke-opacity="0.85" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="93" cy="37" r="6" fill="#FDE68A"/>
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
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="52%" stopColor="#312E81" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="logoArchGrad" x1="28" y1="96" x2="100" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="50%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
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
        stroke="#A78BFA"
        strokeOpacity="0.45"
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
        stroke="#E0E7FF"
        strokeOpacity="0.55"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <polygon
        points="64,52 80,62 80,80 64,90 48,80 48,62"
        fill="url(#logoCubeGrad)"
        stroke="#FEF3C7"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M64 52 L64 90 M48 62 L64 71 L80 62"
        stroke="#FEF3C7"
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="93" cy="37" r="6" fill="#FDE68A" />
    </svg>
  );
};
