interface BrandMarkProps {
  size?: number;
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
      <rect width="32" height="32" rx="7" fill="#18181B" stroke="rgba(255,255,255,0.14)" />
      <path
        d="M8.5 10.5H23.5L13 21.5H23.5"
        stroke="#FAFAFA"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="10.5" r="2.1" fill="#10B981" />
    </svg>
  );
}
