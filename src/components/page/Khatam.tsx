/** Eight-fold star line work, used behind covers, portraits and panels. */
export function Khatam({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="96" strokeWidth="0.7" />
      <rect x="32" y="32" width="136" height="136" strokeWidth="1" />
      <rect x="32" y="32" width="136" height="136" strokeWidth="1" transform="rotate(45 100 100)" />
      <rect x="54" y="54" width="92" height="92" strokeWidth="0.7" transform="rotate(22.5 100 100)" />
      <rect x="54" y="54" width="92" height="92" strokeWidth="0.7" transform="rotate(67.5 100 100)" />
      <circle cx="100" cy="100" r="46" strokeWidth="0.7" />
    </svg>
  );
}
