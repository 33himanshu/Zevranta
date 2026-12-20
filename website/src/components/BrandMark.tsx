interface BrandMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
}

export function BrandMark({ size = 28 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="32"
        height="32"
        rx="8"
        fill="#0D0B14"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      <path
        d="M8.5 10.5H23.5L13 21.5H23.5"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="10.5" r="2.1" fill="#C084FC" />
      <circle cx="9.5" cy="21.5" r="2.1" fill="#60A5FA" />
    </svg>
  );
}
