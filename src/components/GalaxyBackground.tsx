'use client';

export default function GalaxyBackground() {
  const svgNs = ['http:', '', ['www', 'w3', 'org'].join('.'), '2000', 'svg'].join('/');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#041611]"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 90% 50% at 15% 28%, rgba(38, 145, 118, 0.34) 0%, rgba(12, 68, 54, 0.14) 48%, transparent 75%)',
          'radial-gradient(ellipse 75% 45% at 82% 62%, rgba(34, 132, 108, 0.28) 0%, transparent 70%)',
          'radial-gradient(ellipse 60% 40% at 72% 18%, rgba(198, 151, 73, 0.12) 0%, transparent 68%)',
          'radial-gradient(ellipse 80% 50% at 28% 82%, rgba(28, 120, 96, 0.30) 0%, transparent 72%)',
        ].join(', '),
      }}
    >
      <svg xmlns={svgNs} className="h-full w-full">
        <defs>
          <filter id="nebula-dust">
            <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="4" seed="7" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.14  0 0 0 0 0.52  0 0 0 0 0.42  0 0 0 0.28 0" />
          </filter>
          <pattern id="micro-stars" width="260" height="260" patternUnits="userSpaceOnUse">
            <g stroke="#E2BA72" strokeOpacity="0.16" strokeWidth="0.55" fill="none">
              <path d="M180 28 L218 18 L242 48 L224 82 L188 68 Z" />
              <path d="M28 165 L68 148 L96 176 L74 212 M68 148 L56 122" />
            </g>
            <g fill="#FAF8F3">
              <circle cx="18" cy="24" r="0.7" opacity="0.7" /><circle cx="54" cy="14" r="1.1" /><circle cx="88" cy="42" r="0.6" opacity="0.6" />
              <circle cx="126" cy="19" r="0.9" fill="#E2BA72" /><circle cx="154" cy="58" r="0.6" opacity="0.65" /><circle cx="180" cy="28" r="1.2" />
              <circle cx="218" cy="18" r="1.4" fill="#E2BA72" /><circle cx="242" cy="48" r="0.8" /><circle cx="224" cy="82" r="1.1" />
              <circle cx="188" cy="68" r="0.7" /><circle cx="34" cy="86" r="1.3" /><circle cx="76" cy="96" r="0.6" opacity="0.6" />
              <circle cx="114" cy="112" r="0.9" /><circle cx="148" cy="128" r="1.2" fill="#E2BA72" /><circle cx="204" cy="124" r="0.6" opacity="0.7" />
              <circle cx="246" cy="116" r="0.9" /><circle cx="28" cy="165" r="1.1" /><circle cx="68" cy="148" r="1.4" fill="#E2BA72" />
              <circle cx="96" cy="176" r="0.8" /><circle cx="74" cy="212" r="1.1" /><circle cx="56" cy="122" r="0.7" />
              <circle cx="136" cy="188" r="0.6" opacity="0.6" /><circle cx="172" cy="204" r="1.3" /><circle cx="216" cy="192" r="0.7" opacity="0.65" />
              <circle cx="244" cy="234" r="1.1" fill="#E2BA72" /><circle cx="16" cy="238" r="0.8" /><circle cx="112" cy="244" r="0.9" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" filter="url(#nebula-dust)" />
        <rect width="100%" height="100%" fill="url(#micro-stars)" />
      </svg>
    </div>
  );
}
