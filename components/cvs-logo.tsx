type LogoProps = { compact?: boolean; className?: string };

export function CvsLogo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`cvs-logo ${className}`} aria-label="Code Vibe Studios">
      <svg className="cvs-logo__mark" viewBox="0 0 104 70" aria-hidden="true">
        <defs>
          <linearGradient id="logo-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#35dbff" /><stop offset="100%" stopColor="#6271ff" /></linearGradient>
          <linearGradient id="logo-v" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#8d4cff" /><stop offset="100%" stopColor="#36d6ff" /></linearGradient>
          <linearGradient id="logo-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#b05aff" /><stop offset="100%" stopColor="#5a65ff" /></linearGradient>
        </defs>
        <path d="M31 7H13L3 20v30l10 13h18l8-10H19l-6-7V24l6-7h20z" fill="url(#logo-c)" />
        <path d="M34 7h14l8 32 9-32h15L63 63H48z" fill="url(#logo-v)" />
        <path d="M95 7H79L69 20l10 12h11l3 5-5 7H73l-8 19h26l10-15V34L90 22H80l-3-3 5-4h13z" fill="url(#logo-s)" />
        <path d="m54 22 4 8-4 8-4-8z" fill="#e8f8ff" opacity=".92" />
      </svg>
      {!compact && <span className="cvs-logo__wordmark"><span className="cvs-logo__word cvs-logo__word--code">CODE</span><span className="cvs-logo__word cvs-logo__word--vibe">VIBE</span><span className="cvs-logo__word cvs-logo__word--studios">STUDIOS</span></span>}
    </span>
  );
}
