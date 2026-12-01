// Tech Care brand mark — noon-yellow tile with a clean analyst glyph.
export default function NoonEmblem({ className = "", size = "hero" }) {
  const dim = size === "hero" ? "h-[72px] w-[72px]" : "h-9 w-9";

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      aria-label="Tech Care AI Analyst"
    >
      <svg viewBox="0 0 80 80" className={dim} aria-hidden>
        <rect width="80" height="80" rx="20" fill="#FEEE00" />
        <g fill="none" stroke="#23211d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          {/* signal bars */}
          <path d="M24 52 V38" />
          <path d="M34 52 V28" />
          <path d="M44 52 V34" />
          {/* spark accent */}
          <path d="M56 24 l2.2 6.6 L65 33 l-6.8 2.2L56 42 l-2.2-6.8L47 33 l6.8-2.4z" fill="#23211d" stroke="none" />
        </g>
      </svg>
    </div>
  );
}
