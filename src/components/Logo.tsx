export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={`logo ${small ? "logo-small" : ""}`}>
      <svg width={small ? 22 : 28} height={small ? 22 : 28} viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="8" fill="var(--primary)" />
        <path d="M10 10 L6 16 L10 22" stroke="#f4d35e" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 10 L26 16 L22 22" stroke="#f4d35e" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="12.5" r="2.4" fill="#fff" />
        <path d="M12 22 Q16 15 20 22" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
      <span className="logo-text">Human<strong>Code</strong></span>
    </span>
  );
}
