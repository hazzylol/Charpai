// scenes.jsx — hand-drawn SVG region illustrations
// Each scene is a duotone illustration on a gradient base. No stock photos.

function HostelScene({ scene, hue = 18, style = {}, intensity = 1 }) {
  const Comp = SCENES[scene] || SCENES.minarets;
  const grad = `linear-gradient(180deg,
    oklch(78% 0.14 ${hue}) 0%,
    oklch(58% 0.18 ${hue}) 55%,
    oklch(38% 0.12 ${hue + 10}) 100%)`;
  return (
    <div className="photo" style={{ background: grad, ...style }}>
      <Comp hue={hue} intensity={intensity} />
      <div className="photo-grain" />
    </div>
  );
}

// ─────────────── Lahore: minarets, Walled City arches ───────────────
function MinaretsScene({ hue }) {
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="sky-min" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`oklch(82% 0.10 ${hue + 30})`} />
          <stop offset="100%" stopColor={`oklch(60% 0.16 ${hue})`} />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#sky-min)" />
      {/* sun disc */}
      <circle cx="310" cy="80" r="42" fill={`oklch(88% 0.16 ${hue + 50})`} opacity="0.7" />
      {/* far city silhouette */}
      <path d="M0,200 L20,180 L40,195 L60,170 L80,185 L120,160 L160,180 L200,150 L240,175 L280,155 L320,170 L360,140 L400,165 L400,280 L0,280 Z"
            fill={`oklch(28% 0.10 ${hue})`} opacity="0.5" />
      {/* main mosque silhouette: arches + 2 minarets */}
      <g fill={`oklch(18% 0.06 ${hue})`}>
        {/* left minaret */}
        <rect x="60" y="80" width="14" height="200" />
        <rect x="55" y="70" width="24" height="14" />
        <circle cx="67" cy="64" r="11" />
        <rect x="65" y="44" width="4" height="20" />
        <circle cx="67" cy="40" r="3" fill={`oklch(80% 0.16 ${hue + 60})`} />
        {/* dome center */}
        <path d="M150,200 Q200,120 250,200 Z" />
        <rect x="148" y="195" width="104" height="14" />
        <rect x="198" y="100" width="4" height="22" />
        <circle cx="200" cy="96" r="3" fill={`oklch(80% 0.16 ${hue + 60})`} />
        {/* arches */}
        <path d="M155,209 L155,250 Q155,225 175,225 Q195,225 195,250 L195,209 Z" />
        <path d="M205,209 L205,250 Q205,225 225,225 Q245,225 245,250 L245,209 Z" />
        {/* right minaret */}
        <rect x="326" y="80" width="14" height="200" />
        <rect x="321" y="70" width="24" height="14" />
        <circle cx="333" cy="64" r="11" />
        <rect x="331" y="44" width="4" height="20" />
        <circle cx="333" cy="40" r="3" fill={`oklch(80% 0.16 ${hue + 60})`} />
        {/* base wall */}
        <rect x="0" y="245" width="400" height="40" />
      </g>
      {/* birds */}
      <g fill="none" stroke={`oklch(95% 0.02 ${hue})`} strokeWidth="1.4" opacity="0.5">
        <path d="M100,60 q4,-4 8,0 q4,-4 8,0" />
        <path d="M240,40 q3,-3 6,0 q3,-3 6,0" />
      </g>
    </svg>
  );
}

// ─────────────── Karachi: coastline ───────────────
function CoastScene({ hue }) {
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="sky-co" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`oklch(80% 0.10 ${hue + 30})`} />
          <stop offset="100%" stopColor={`oklch(72% 0.14 ${hue})`} />
        </linearGradient>
        <linearGradient id="sea-co" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`oklch(55% 0.16 ${hue})`} />
          <stop offset="100%" stopColor={`oklch(32% 0.12 ${hue})`} />
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#sky-co)" />
      <rect y="160" width="400" height="120" fill="url(#sea-co)" />
      {/* sun */}
      <circle cx="80" cy="80" r="36" fill={`oklch(88% 0.16 60)`} opacity="0.85" />
      {/* horizon glow */}
      <rect y="155" width="400" height="14" fill={`oklch(80% 0.16 50)`} opacity="0.5" />
      {/* boats */}
      <g fill={`oklch(15% 0.04 ${hue})`}>
        <path d="M180,175 L240,175 L230,184 L190,184 Z" />
        <rect x="208" y="155" width="2" height="20" />
        <path d="M210,155 L210,172 L226,172 Z" fill={`oklch(85% 0.08 ${hue + 30})`} />
        <path d="M310,180 L350,180 L344,186 L316,186 Z" />
      </g>
      {/* sandy shore */}
      <path d="M0,250 Q100,235 200,250 T400,245 L400,280 L0,280 Z"
            fill={`oklch(78% 0.10 60)`} />
      {/* palm tree right */}
      <g fill={`oklch(18% 0.04 ${hue})`}>
        <path d="M360,250 Q358,200 364,160 L368,160 Q370,200 368,250 Z" />
        <path d="M364,160 q-30,-10 -52,2 q26,-4 50,8" />
        <path d="M364,160 q30,-12 56,-2 q-30,2 -54,10" />
        <path d="M364,160 q-20,-22 -40,-30 q14,16 36,38" />
        <path d="M364,160 q22,-22 46,-26 q-18,12 -42,34" />
      </g>
      {/* waves */}
      <g fill="none" stroke={`oklch(90% 0.06 ${hue})`} strokeWidth="1.5" opacity="0.6">
        <path d="M20,220 q12,-3 24,0 q12,-3 24,0 q12,-3 24,0" />
        <path d="M250,235 q12,-3 24,0 q12,-3 24,0 q12,-3 24,0" />
      </g>
    </svg>
  );
}

// ─────────────── Islamabad: Margalla foothills ───────────────
function MargallaScene({ hue }) {
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="sky-mg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`oklch(82% 0.08 ${hue + 30})`} />
          <stop offset="100%" stopColor={`oklch(68% 0.12 ${hue})`} />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#sky-mg)" />
      {/* back hills */}
      <path d="M0,160 L60,110 L130,150 L210,90 L290,140 L360,100 L400,135 L400,280 L0,280 Z"
            fill={`oklch(50% 0.12 ${hue})`} opacity="0.75" />
      {/* mid hills */}
      <path d="M0,200 L80,150 L180,195 L260,140 L340,180 L400,160 L400,280 L0,280 Z"
            fill={`oklch(38% 0.14 ${hue})`} />
      {/* front hills */}
      <path d="M0,240 L100,200 L220,230 L320,195 L400,220 L400,280 L0,280 Z"
            fill={`oklch(22% 0.10 ${hue})`} />
      {/* pine trees scattered */}
      <g fill={`oklch(15% 0.06 ${hue})`}>
        {[60, 130, 280, 350].map((x, i) => (
          <g key={i} transform={`translate(${x}, ${200 + (i%2)*8})`}>
            <path d="M0,0 L-7,16 L7,16 Z" />
            <path d="M0,8 L-9,24 L9,24 Z" />
            <rect x="-1.5" y="22" width="3" height="6" />
          </g>
        ))}
      </g>
      {/* sun */}
      <circle cx="320" cy="60" r="28" fill={`oklch(92% 0.14 60)`} opacity="0.7" />
    </svg>
  );
}

// ─────────────── Peshawar: bazaar arches ───────────────
function BazaarScene({ hue }) {
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="sky-bz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`oklch(82% 0.12 ${hue + 30})`} />
          <stop offset="100%" stopColor={`oklch(68% 0.16 ${hue})`} />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#sky-bz)" />
      {/* sun */}
      <circle cx="280" cy="70" r="34" fill={`oklch(90% 0.16 60)`} opacity="0.8" />
      {/* archway facade */}
      <g fill={`oklch(22% 0.08 ${hue})`}>
        <rect x="0" y="100" width="400" height="180" />
      </g>
      {/* cut out arches (lighter back) */}
      <g fill={`oklch(60% 0.14 ${hue})`}>
        <path d="M30,280 L30,180 Q30,140 70,140 Q110,140 110,180 L110,280 Z" />
        <path d="M150,280 L150,180 Q150,140 190,140 Q230,140 230,180 L230,280 Z" />
        <path d="M270,280 L270,180 Q270,140 310,140 Q350,140 350,180 L350,280 Z" />
      </g>
      {/* lanterns hanging */}
      <g fill={`oklch(78% 0.18 60)`}>
        <line x1="70" y1="100" x2="70" y2="118" stroke={`oklch(20% 0.05 ${hue})`} strokeWidth="1" />
        <circle cx="70" cy="122" r="4" />
        <line x1="190" y1="100" x2="190" y2="118" stroke={`oklch(20% 0.05 ${hue})`} strokeWidth="1" />
        <circle cx="190" cy="122" r="4" />
        <line x1="310" y1="100" x2="310" y2="118" stroke={`oklch(20% 0.05 ${hue})`} strokeWidth="1" />
        <circle cx="310" cy="122" r="4" />
      </g>
      {/* people silhouettes */}
      <g fill={`oklch(15% 0.04 ${hue})`} opacity="0.9">
        <ellipse cx="70" cy="246" rx="6" ry="3" />
        <rect x="66" y="218" width="8" height="28" rx="2" />
        <circle cx="70" cy="212" r="5" />
        <ellipse cx="190" cy="248" rx="5" ry="3" />
        <rect x="187" y="222" width="7" height="26" rx="2" />
        <circle cx="190" cy="216" r="4.5" />
      </g>
      {/* top edge stripe */}
      <rect y="90" width="400" height="12" fill={`oklch(38% 0.14 60)`} />
    </svg>
  );
}

const SCENES = {
  minarets: MinaretsScene,
  coast: CoastScene,
  margalla: MargallaScene,
  bazaar: BazaarScene,
};

Object.assign(window, { HostelScene });
