export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-label="pa-uc logo" role="img">
      <rect x="4" y="6" width="28" height="4" rx="2" fill="#7FA3C7" />
      <rect x="4" y="12" width="28" height="4" rx="2" fill="#7FA3C7" />
      <rect x="4" y="18" width="28" height="4" rx="2" fill="#7FA3C7" />
      <path d="M4 24h28l-14 8z" fill="#1F3A66" />
    </svg>
  );
}
