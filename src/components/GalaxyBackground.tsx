'use client';

export default function GalaxyBackground() {
  const svgNs = ['http:', '', ['www', 'w3', 'org'].join('.'), '2000', 'svg'].join('/');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden mix-blend-screen"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 80% 45% at 15% 15%, rgba(45, 195, 155, 0.24), transparent 65%), radial-gradient(ellipse 70% 50% at 85% 38%, rgba(226, 186, 114, 0.18), transparent 65%), radial-gradient(ellipse 85% 50% at 22% 78%, rgba(45, 195, 155, 0.26), transparent 65%)',
      }}
    >
      <svg xmlns={svgNs} className="h-full w-full">
        <defs>
          <pattern id="salam-constellations" width="360" height="360" patternUnits="userSpaceOnUse">
            <g stroke="#E2BA72" strokeOpacity="0.45" strokeWidth="1" fill="none">
              <path d="M36 52 L108 32 L152 84 L118 142 L52 118 Z" />
              <path d="M225 44 L298 76 L336 34 M298 76 L274 142 L344 172" />
              <path d="M58 248 L128 218 L184 264 L144 322 M128 218 L108 172" />
              <path d="M230 238 L292 208 L342 255 L304 322 L242 298 Z" />
            </g>
            <g fill="#FAF8F3">
              <circle cx="36" cy="52" r="2.2" />
              <circle cx="108" cy="32" r="2.8" fill="#E2BA72" />
              <circle cx="152" cy="84" r="1.8" />
              <circle cx="118" cy="142" r="2.4" fill="#E2BA72" />
              <circle cx="52" cy="118" r="1.6" />
              <circle cx="225" cy="44" r="2" />
              <circle cx="298" cy="76" r="2.9" fill="#E2BA72" />
              <circle cx="336" cy="34" r="1.8" />
              <circle cx="274" cy="142" r="2.2" />
              <circle cx="344" cy="172" r="1.7" />
              <circle cx="58" cy="248" r="2.1" />
              <circle cx="128" cy="218" r="2.7" fill="#E2BA72" />
              <circle cx="184" cy="264" r="1.9" />
              <circle cx="144" cy="322" r="2.3" />
              <circle cx="230" cy="238" r="1.9" />
              <circle cx="292" cy="208" r="2.6" fill="#E2BA72" />
              <circle cx="342" cy="255" r="1.9" />
              <circle cx="304" cy="322" r="2.4" />
              <circle cx="242" cy="298" r="1.6" />
              <circle cx="185" cy="155" r="1.6" />
              <circle cx="22" cy="192" r="1.5" />
              <circle cx="198" cy="345" r="1.7" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#salam-constellations)" />
      </svg>
    </div>
  );
}
