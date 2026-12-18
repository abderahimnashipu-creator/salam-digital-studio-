'use client';

export default function GalaxyBackground() {
  const svgNs = ['http:', '', ['www', 'w3', 'org'].join('.'), '2000', 'svg'].join('/');

  return (
    <div aria-hidden="true" className="salam-galaxy-bg pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <svg xmlns={svgNs} className="h-full w-full opacity-90">
        <defs>
          <pattern id="salam-constellations" width="380" height="380" patternUnits="userSpaceOnUse">
            <g stroke="#E2BA72" strokeOpacity="0.28" strokeWidth="0.9" fill="none">
              <path d="M40 58 L112 36 L158 90 L124 148 L56 126 Z" />
              <path d="M235 48 L305 80 L342 38 M305 80 L282 145 L350 175" />
              <path d="M62 258 L132 228 L188 274 L148 332 M132 228 L112 182" />
              <path d="M238 248 L298 218 L348 265 L310 332 L250 308 Z" />
            </g>
            <g fill="#FAF8F3">
              <circle cx="40" cy="58" r="1.8" />
              <circle cx="112" cy="36" r="2.4" fill="#E2BA72" />
              <circle cx="158" cy="90" r="1.5" />
              <circle cx="124" cy="148" r="2.1" fill="#E2BA72" />
              <circle cx="56" cy="126" r="1.4" />
              <circle cx="235" cy="48" r="1.7" />
              <circle cx="305" cy="80" r="2.5" fill="#E2BA72" />
              <circle cx="342" cy="38" r="1.5" />
              <circle cx="282" cy="145" r="1.9" />
              <circle cx="350" cy="175" r="1.4" />
              <circle cx="62" cy="258" r="1.8" />
              <circle cx="132" cy="228" r="2.3" fill="#E2BA72" />
              <circle cx="188" cy="274" r="1.6" />
              <circle cx="148" cy="332" r="2" />
              <circle cx="238" cy="248" r="1.6" />
              <circle cx="298" cy="218" r="2.2" fill="#E2BA72" />
              <circle cx="348" cy="265" r="1.6" />
              <circle cx="310" cy="332" r="2" />
              <circle cx="250" cy="308" r="1.4" />
              <circle cx="190" cy="162" r="1.3" />
              <circle cx="24" cy="198" r="1.3" />
              <circle cx="205" cy="355" r="1.4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#salam-constellations)" />
      </svg>
    </div>
  );
}
