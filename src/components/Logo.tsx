export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="dropGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FB923C" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#logoGrad)" />
      {/* G */}
      <text x="7" y="32" fontFamily="Montserrat, Arial, sans-serif" fontWeight="800" fontSize="20" fill="#FFFFFF">G</text>
      {/* N */}
      <text x="22" y="32" fontFamily="Montserrat, Arial, sans-serif" fontWeight="800" fontSize="20" fill="#F97316">N</text>
      {/* Paint drop */}
      <circle cx="39" cy="11" r="4.5" fill="url(#dropGrad)" />
      {/* Brush stroke */}
      <path d="M37 16 Q35 20 38 24" stroke="#F97316" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
