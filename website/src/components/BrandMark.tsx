interface BrandMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
}

export function BrandMark({ size = 32, variant = 'light' }: BrandMarkProps) {
  const bgFill = variant === 'dark' ? '#1E293B' : '#0B1120';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill={bgFill} />
      <path
        d="M8 10H24L13 22H24"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="10" r="2.2" fill="#10B981" />
      {variant === 'light' ? <circle cx="9.5" cy="22" r="2.2" fill="#3B82F6" /> : null}
    </svg>
  );
}
