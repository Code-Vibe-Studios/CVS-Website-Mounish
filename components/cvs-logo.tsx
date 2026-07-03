type LogoProps = { compact?: boolean; className?: string };

export function CvsLogo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`cvs-logo ${className}`} aria-label="Code Vibe Studios">
      <svg className="cvs-logo__mark" viewBox="0 0 76 64" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="cvs-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#32d3ff" />
            <stop offset="48%" stopColor="#5f8cff" />
            <stop offset="100%" stopColor="#8a42ff" />
          </linearGradient>
        </defs>
        <path d="M27 10H11L3 22l8 12h13l6 10H13L0 25 13 6h21z" fill="url(#cvs-gradient)" />
        <path d="M25 16h12l9 25 9-25h13L48 58H35z" fill="url(#cvs-gradient)" />
        <path d="M66 10H51l-8 12 9 7h11l4 5-5 8H48L40 54h26l10-18-11-9H54l-3-5 4-6h11z" fill="url(#cvs-gradient)" />
      </svg>
      {!compact && <span className="cvs-logo__wordmark"><b>CODE</b><em>VIBE</em><b>STUDIOS</b></span>}
    </span>
  );
}
