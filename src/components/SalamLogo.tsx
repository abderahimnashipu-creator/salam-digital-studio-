import React from 'react';

export function SalamLogo({ size = 38 }: { size?: number }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://w3.org"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="44" height="44" rx="12" fill="#0D4A3A" stroke="#C69749" strokeWidth="2" />
        <path
          d="M31 15.5H20.5C18.0147 15.5 16 17.5147 16 20C16 22.4853 18.0147 24.5 20.5 24.5H27.5C29.9853 24.5 32 26.5147 32 29C32 31.4853 29.9853 33.5 27.5 33.5H17"
          stroke="#E2BA72"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="32.5" cy="15.5" r="2.2" fill="#C69749" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-serif text-lg font-bold tracking-wide text-[#FAF8F3]">
          SALAM
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C69749]">
          Digital Studio
        </span>
      </div>
    </div>
  );
}
