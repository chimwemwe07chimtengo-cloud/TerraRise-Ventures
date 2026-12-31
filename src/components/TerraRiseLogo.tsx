interface TerraRiseLogoProps {
  /** 'mark' renders just the compact sun-sprout-fields emblem (ideal next to HTML nav text).
   *  'full' renders the complete lockup with the TerraRise VENTURES wordmark (for dark navy surfaces). */
  variant?: 'mark' | 'full';
  className?: string;
}

const RAY_COUNT = 15;
const SUN_CX = 150;
const SUN_CY = 122;
const INNER_R = 52;
const OUTER_R = 104;

// 15 symmetrical tapered golden rays fanning from ~170° (left, just above horizon) to ~10° (right)
const SUN_RAYS = Array.from({ length: RAY_COUNT }, (_, i) => {
  const angleDeg = 170 - (i * 160) / (RAY_COUNT - 1);
  const rad = (angleDeg * Math.PI) / 180;
  const perp = rad + Math.PI / 2;
  const halfBase = 3.2;

  const bx1 = SUN_CX + Math.cos(rad) * INNER_R + Math.cos(perp) * halfBase;
  const by1 = SUN_CY - Math.sin(rad) * INNER_R - Math.sin(perp) * halfBase;
  const bx2 = SUN_CX + Math.cos(rad) * INNER_R - Math.cos(perp) * halfBase;
  const by2 = SUN_CY - Math.sin(rad) * INNER_R + Math.sin(perp) * halfBase;
  const tx = SUN_CX + Math.cos(rad) * OUTER_R;
  const ty = SUN_CY - Math.sin(rad) * OUTER_R;

  return `${bx1.toFixed(1)},${by1.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)} ${bx2.toFixed(1)},${by2.toFixed(1)}`;
});

export function TerraRiseLogo({ variant = 'mark', className = 'h-9 w-auto' }: TerraRiseLogoProps) {
  if (variant === 'mark') {
    return (
      <svg
        viewBox="40 16 220 144"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="TerraRise Ventures logo"
      >
        {/* Original tapered sun rays */}
        {SUN_RAYS.map((points, i) => (
          <polygon key={i} points={points} fill="#E6A932" />
        ))}

        {/* Rising semicircle sun */}
        <path d="M 103 122 A 47 47 0 0 1 197 122 Z" fill="#E6A932" />

        {/* 4 curved agricultural field ridges */}
        <path d="M 67 141 Q 108 122 152 124 Q 124 128 96 146 Z" fill="#BA8B3B" />
        <path d="M 101 150 Q 137 125 184 125 Q 147 132 118 156 Z" fill="#1A4420" />
        <path d="M 131 156 Q 168 128 214 134 Q 178 138 152 157 Z" fill="#5B6123" />
        <path d="M 171 144 Q 198 134 233 141 Q 204 143 185 150 Z" fill="#495022" />

        {/* Sprout stem & two veined leaves */}
        <path
          d="M 148 133 C 148 119 148 111 146 104"
          stroke="#1D6835"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 151 133 C 151 119 152 110 155 103"
          stroke="#1D6835"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 148 113 C 133 111 124 100 123 86 C 138 87 148 96 149 111 Z"
          fill="#1D6835"
        />
        <path
          d="M 129 91 Q 139 98 147 109"
          stroke="#E6A932"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M 151 111 C 153 95 163 85 178 84 C 177 99 167 109 152 112 Z"
          fill="#1D6835"
        />
        <path
          d="M 172 89 Q 162 97 153 109"
          stroke="#E6A932"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="20 16 260 206"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="TerraRise Ventures logo"
    >
      {/* Original tapered sun rays */}
      {SUN_RAYS.map((points, i) => (
        <polygon key={i} points={points} fill="#E6A932" />
      ))}

      {/* Rising semicircle sun */}
      <path d="M 103 122 A 47 47 0 0 1 197 122 Z" fill="#E6A932" />

      {/* 4 curved agricultural field ridges */}
      <path d="M 67 141 Q 108 122 152 124 Q 124 128 96 146 Z" fill="#BA8B3B" />
      <path d="M 101 150 Q 137 125 184 125 Q 147 132 118 156 Z" fill="#1A4420" />
      <path d="M 131 156 Q 168 128 214 134 Q 178 138 152 157 Z" fill="#5B6123" />
      <path d="M 171 144 Q 198 134 233 141 Q 204 143 185 150 Z" fill="#495022" />

      {/* Sprout stem & two veined leaves */}
      <path
        d="M 148 133 C 148 119 148 111 146 104"
        stroke="#1D6835"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M 151 133 C 151 119 152 110 155 103"
        stroke="#1D6835"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M 148 113 C 133 111 124 100 123 86 C 138 87 148 96 149 111 Z"
        fill="#1D6835"
      />
      <path
        d="M 129 91 Q 139 98 147 109"
        stroke="#E6A932"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M 151 111 C 153 95 163 85 178 84 C 177 99 167 109 152 112 Z"
        fill="#1D6835"
      />
      <path
        d="M 172 89 Q 162 97 153 109"
        stroke="#E6A932"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Full wordmark — crisp white on dark navy footer */}
      <text
        x="150"
        y="191"
        textAnchor="middle"
        fill="#FFFFFF"
        style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontWeight: 400,
          fontSize: '43px',
          letterSpacing: '-0.01em',
        }}
      >
        TerraRise
      </text>

      {/* Original tapered accents + VENTURES subtitle */}
      <polygon points="44,209 78,207.2 78,210.8" fill="#E6A932" />
      <text
        x="150"
        y="214"
        textAnchor="middle"
        fill="#E5ECF2"
        style={{
          fontFamily: "'DM Sans', Arial, sans-serif",
          fontWeight: 600,
          fontSize: '15.5px',
          letterSpacing: '0.32em',
        }}
      >
        VENTURES
      </text>
      <polygon points="256,209 222,207.2 222,210.8" fill="#E6A932" />
    </svg>
  );
}
