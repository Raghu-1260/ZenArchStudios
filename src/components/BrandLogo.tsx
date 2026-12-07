interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-5 w-5' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="zenarchGoldGrad" x1="50" y1="15" x2="50" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DEC49E" />
          <stop offset="100%" stopColor="#C8A97E" />
        </linearGradient>
      </defs>
      {/* Official ZenArch Roof Chevron + Keystone Square */}
      <polygon points="50,15 95,85 80,85 50,38 20,85 5,85" fill="url(#zenarchGoldGrad)" />
      <rect x="42.5" y="68" width="15" height="15" fill="#DEC49E" />
    </svg>
  );
}
