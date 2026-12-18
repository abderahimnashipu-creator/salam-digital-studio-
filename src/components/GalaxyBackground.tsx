'use client';

export default function GalaxyBackground() {
  const svgNs = ['http:', '', ['www', 'w3', 'org'].join('.'), '2000', 'svg'].join('/');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030C0A]"
      style={{
        backgroundImage: [
          'linear-gradient(135deg, rgba(3,12,10,0.92) 0%, rgba(16,84,68,0.42) 38%, rgba(44,168,138,0.28) 52%, rgba(12,64,52,0.38) 68%, rgba(3,12,10,0.94) 100%)',
          'radial-gradient(circle at 18% 72%, rgba(56, 198, 162, 0.34), transparent 45%)',
          'radial-gradient(circle at 78% 24%, rgba(42, 165, 134, 0.28), transparent 48%)',
          'radial-gradient(circle at 52% 48%, rgba(226, 186, 114, 0.12), transparent 55%)',
        ].join(', '),
      }}
    >
      <svg xmlns={svgNs} className="h-full w-full">
        <defs>
          <pattern id="dense-stardust" width="180" height="180" patternUnits="userSpaceOnUse">
            <g fill="#FFFFFF">
              <circle cx="12" cy="18" r="0.6" opacity="0.65" /><circle cx="38" cy="11" r="1.1" /><circle cx="67" cy="29" r="0.5" opacity="0.55" />
              <circle cx="94" cy="14" r="0.8" fill="#E2BA72" /><circle cx="128" cy="24" r="0.6" opacity="0.7" /><circle cx="162" cy="16" r="1.2" />
              <circle cx="24" cy="48" r="0.9" /><circle cx="52" cy="62" r="0.5" opacity="0.5" /><circle cx="83" cy="51" r="1.3" fill="#E2BA72" />
              <circle cx="115" cy="44" r="0.6" opacity="0.65" /><circle cx="146" cy="58" r="0.9" /><circle cx="171" cy="49" r="0.5" opacity="0.6" />
              <circle cx="16" cy="88" r="0.5" opacity="0.6" /><circle cx="44" cy="96" r="1.2" /><circle cx="72" cy="84" r="0.6" opacity="0.7" />
              <circle cx="104" cy="92" r="0.8" /><circle cx="136" cy="82" r="1.4" fill="#E2BA72" /><circle cx="166" cy="95" r="0.7" />
              <circle cx="29" cy="126" r="1.1" fill="#E2BA72" /><circle cx="61" cy="118" r="0.5" opacity="0.55" /><circle cx="91" cy="132" r="0.9" />
              <circle cx="121" cy="121" r="0.6" opacity="0.65" /><circle cx="154" cy="134" r="1.1" /><circle cx="14" cy="158" r="0.8" />
              <circle cx="48" cy="164" r="0.6" opacity="0.6" /><circle cx="79" cy="154" r="1.2" /><circle cx="112" cy="168" r="0.5" opacity="0.55" />
              <circle cx="142" cy="159" r="0.9" fill="#E2BA72" /><circle cx="172" cy="166" r="0.7" /><circle cx="98" cy="68" r="0.5" opacity="0.5" />
            </g>
          </pattern>
          <pattern id="constellation-web" width="380" height="380" patternUnits="userSpaceOnUse">
            <g stroke="#E2BA72" strokeOpacity="0.24" strokeWidth="0.7" fill="none">
              <path d="M235 42 L298 28 L338 68 L312 118 L254 98 Z" />
              <path d="M36 225 L92 198 L138 238 L106 292 M92 198 L74 158" />
              <path d="M240 255 L302 232 L348 272" />
            </g>
            <g fill="#FAF8F3">
              <circle cx="235" cy="42" r="1.6" /><circle cx="298" cy="28" r="2" fill="#E2BA72" />
              <circle cx="338" cy="68" r="1.4" /><circle cx="312" cy="118" r="1.8" fill="#E2BA72" />
              <circle cx="254" cy="98" r="1.3" /><circle cx="36" cy="225" r="1.5" />
              <circle cx="92" cy="198" r="2" fill="#E2BA72" /><circle cx="138" cy="238" r="1.4" />
              <circle cx="106" cy="292" r="1.7" /><circle cx="240" cy="255" r="1.5" />
              <circle cx="302" cy="232" r="1.9" fill="#E2BA72" /><circle cx="348" cy="272" r="1.4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dense-stardust)" />
        <rect width="100%" height="100%" fill="url(#constellation-web)" />
      </svg>
    </div>
  );
            }
