/** Eight-fold star line work, used behind covers, portraits and panels. Wrap it in Draw to draw it on scroll. */
export function Khatam({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="96" strokeWidth="0.7" pathLength={1} className="ink" />
      <rect x="32" y="32" width="136" height="136" strokeWidth="1" pathLength={1} className="ink" />
      <rect x="32" y="32" width="136" height="136" strokeWidth="1" pathLength={1} className="ink" transform="rotate(45 100 100)" />
      <rect x="54" y="54" width="92" height="92" strokeWidth="0.7" pathLength={1} className="ink" transform="rotate(22.5 100 100)" />
      <rect x="54" y="54" width="92" height="92" strokeWidth="0.7" pathLength={1} className="ink" transform="rotate(67.5 100 100)" />
      <circle cx="100" cy="100" r="46" strokeWidth="0.7" pathLength={1} className="ink" />
    </svg>
  );
}
