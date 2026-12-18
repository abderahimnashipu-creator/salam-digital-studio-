'use client';

export default function GalaxyBackground() {
  const svgNs = ['http:', '', ['www', 'w3', 'org'].join('.'), '2000', 'svg'].join('/');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020908]"
      style={{
        backgroundImage: [
          'linear-gradient(135deg, #020908 0%, rgba(14,72,58,0.48) 36%, rgba(48,176,144,0.34) 50%, rgba(12,62,50,0.44) 64%, #020908 100%)',
          'radial-gradient(circle at 16% 74%, rgba(62, 208, 170, 0.36), transparent 44%)',
          'radial-gradient(circle at 82% 24%, rgba(44, 168, 136, 0.32), transparent 46%)',
        ].join(', '),
      }}
    >
      <svg xmlns={svgNs} className="h-full w-full">
        <defs>
          <filter id="milkyway-dust">
            <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="5" seed="11" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.62  0 0 0 0 0.50  0 0 0 0.34 0" />
          </filter>
          <pattern id="stardust-field" width="160" height="160" patternUnits="userSpaceOnUse">
            <g fill="#FFFFFF">
              <circle cx="10" cy="14" r="0.6" opacity="0.7" /><circle cx="34" cy="9" r="1.2" /><circle cx="59" cy="26" r="0.5" opacity="0.6" />
              <circle cx="86" cy="12" r="0.9" fill="#E2BA72" /><circle cx="116" cy="22" r="0.6" opacity="0.75" /><circle cx="146" cy="15" r="1.3" />
              <circle cx="21" cy="44" r="1" /><circle cx="47" cy="56" r="0.5" opacity="0.55" /><circle cx="75" cy="46" r="1.4" fill="#E2BA72" />
              <circle cx="104" cy="39" r="0.6" opacity="0.7" /><circle cx="132" cy="52" r="1" /><circle cx="154" cy="44" r="0.5" opacity="0.65" />
              <circle cx="14" cy="79" r="0.5" opacity="0.65" /><circle cx="39" cy="86" r="1.3" /><circle cx="65" cy="75" r="0.6" opacity="0.75" />
              <circle cx="94" cy="83" r="0.9" /><circle cx="122" cy="74" r="1.5" fill="#E2BA72" /><circle cx="149" cy="85" r="0.7" />
              <circle cx="26" cy="114" r="1.1" fill="#E2BA72" /><circle cx="55" cy="106" r="0.5" opacity="0.6" /><circle cx="82" cy="119" r="0.9" />
              <circle cx="109" cy="109" r="0.6" opacity="0.7" /><circle cx="139" cy="121" r="1.2" /><circle cx="12" cy="142" r="0.8" />
              <circle cx="43" cy="148" r="0.6" opacity="0.65" /><circle cx="71" cy="139" r="1.3" /><circle cx="101" cy="151" r="0.5" opacity="0.6" />
              <circle cx="128" cy="143" r="1" fill="#E2BA72" /><circle cx="154" cy="149" r="0.7" /><circle cx="88" cy="61" r="0.5" opacity="0.55" />
            </g>
          </pattern>
          <pattern id="constellation-net" width="360" height="360" patternUnits="userSpaceOnUse">
            <g stroke="#E2BA72" strokeOpacity="0.24" strokeWidth="0.65" fill="none">
              <path d="M225 38 L286 24 L324 62 L298 110 L242 92 Z" />
              <path d="M32 215 L86 188 L130 226 L98 278 M86 188 L68 150" />
            </g>
            <g fill="#FAF8F3">
              <circle cx="225" cy="38" r="1.6" /><circle cx="286" cy="24" r="2.1" fill="#E2BA72" />
              <circle cx="324" cy="62" r="1.4" /><circle cx="298" cy="110" r="1.8" fill="#E2BA72" />
              <circle cx="242" cy="92" r="1.3" /><circle cx="32" cy="215" r="1.5" />
              <circle cx="86" cy="188" r="2.1" fill="#E2BA72" /><circle cx="130" cy="226" r="1.4" /><circle cx="98" cy="278" r="1.7" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" filter="url(#milkyway-dust)" />
        <rect width="100%" height="100%" fill="url(#stardust-field)" />
        <rect width="100%" height="100%" fill="url(#constellation-net)" />
      </svg>
      <span className="salam-shooting-star salam-star-1" />
      <span className="salam-shooting-star salam-star-2" />
    </div>
  );
}
