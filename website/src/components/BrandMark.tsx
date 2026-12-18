interface BrandMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
}

export function BrandMark({ size = 30, variant = 'light' }: BrandMarkProps) {
  const bg = variant === 'dark' ? '#1E293B' : '#0B1120';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill={bg} />
      <path
        d="M8.5 10.5H23.5L13 21.5H23.5"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="10.5" r="2.1" fill="#10B981" />
      <circle cx="9.5" cy="21.5" r="2.1" fill="#3B82F6" />
    </svg>
  );
}
