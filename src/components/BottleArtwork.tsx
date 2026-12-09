import React from 'react';
import { Perfume } from '../data/perfumes';

interface BottleArtworkProps {
  perfume: Perfume;
  className?: string;
  showShadow?: boolean;
  compact?: boolean;
}

export const BottleArtwork: React.FC<BottleArtworkProps> = ({
  perfume,
  className = 'w-28 h-40',
  showShadow = true,
  compact = false,
}) => {
  const { bottle, name, concentration } = perfume;
  const uid = `b-${perfume.id}-${compact ? 'sm' : 'lg'}`;
  const isExtrait = concentration === 'Extrait de Parfum';
  const shortConc = isExtrait ? 'EXTRAIT' : 'EDP';

  // Cap rendering by architectural style
  const renderCap = () => {
    switch (bottle.cap) {
      case 'stone-cylinder':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#262626" />
                <stop offset="32%" stopColor="#383838" />
                <stop offset="70%" stopColor="#1B1B1B" />
                <stop offset="100%" stopColor="#111111" />
              </linearGradient>
            </defs>
            <rect x="44" y="14" width="32" height="28" rx="1.5" fill={`url(#${uid}-cap)`} />
            <ellipse cx="60" cy="14" rx="16" ry="2.2" fill="#2D2D2D" />
            <rect x="44" y="40" width="32" height="2" fill="#0A0A0A" opacity="0.45" />
          </g>
        );
      case 'charcoal-octagon':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B3A39" />
                <stop offset="35%" stopColor="#575553" />
                <stop offset="68%" stopColor="#2D2C2B" />
                <stop offset="100%" stopColor="#1D1C1B" />
              </linearGradient>
            </defs>
            <polygon points="43,16 77,16 79,20 79,38 77,41 43,41 41,38 41,20" fill={`url(#${uid}-cap)`} />
            <line x1="51" y1="16" x2="51" y2="41" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="0.8" />
            <line x1="69" y1="16" x2="69" y2="41" stroke="#000000" strokeOpacity="0.35" strokeWidth="0.8" />
            {/* Collar */}
            <rect x="49" y="41" width="22" height="7" fill="#3A312A" />
          </g>
        );
      case 'brass-cylinder':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C6843" />
                <stop offset="28%" stopColor="#B89B6A" />
                <stop offset="56%" stopColor="#D6BE93" />
                <stop offset="82%" stopColor="#8E764C" />
                <stop offset="100%" stopColor="#655334" />
              </linearGradient>
            </defs>
            <rect x="42" y="10" width="36" height="27" rx="2" fill={`url(#${uid}-cap)`} />
            <ellipse cx="60" cy="10" rx="18" ry="2.2" fill="#C7AC7E" />
            {/* Glass neck collar */}
            <rect x="49" y="37" width="22" height="7" fill="#8B6334" opacity="0.7" />
          </g>
        );
      case 'brass-aged':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6E5A38" />
                <stop offset="32%" stopColor="#A68B59" />
                <stop offset="68%" stopColor="#7B653E" />
                <stop offset="100%" stopColor="#564528" />
              </linearGradient>
            </defs>
            <rect x="46" y="18" width="28" height="24" rx="1.5" fill={`url(#${uid}-cap)`} />
            <ellipse cx="60" cy="18" rx="14" ry="2" fill="#B59B69" />
          </g>
        );
      case 'bone-sculpted':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F4F1EA" />
                <stop offset="60%" stopColor="#E4DFD4" />
                <stop offset="100%" stopColor="#CFC8BA" />
              </linearGradient>
            </defs>
            <path
              d="M42,16 C44,10 78,9 79,17 C80,24 72,30 71,41 L49,41 C48,30 40,22 42,16 Z"
              fill={`url(#${uid}-cap)`}
            />
            <path d="M44,15 Q60,19 77,15" stroke="#FFFFFF" strokeOpacity="0.55" fill="none" strokeWidth="1" />
          </g>
        );
      case 'bone-fluted':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#DED9CD" />
                <stop offset="35%" stopColor="#F5F2EB" />
                <stop offset="75%" stopColor="#E2DDD1" />
                <stop offset="100%" stopColor="#CBC4B6" />
              </linearGradient>
            </defs>
            <path
              d="M43,12 C48,9 72,9 77,12 L73,39 L47,39 Z"
              fill={`url(#${uid}-cap)`}
            />
            <line x1="53" y1="12" x2="54" y2="39" stroke="#BDB6A7" strokeWidth="0.9" opacity="0.65" />
            <line x1="60" y1="11" x2="60" y2="39" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
            <line x1="67" y1="12" x2="66" y2="39" stroke="#BDB6A7" strokeWidth="0.9" opacity="0.65" />
          </g>
        );
      case 'bone-sphere':
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}-cap`} cx="36%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#FAF8F3" />
                <stop offset="55%" stopColor="#E6E1D6" />
                <stop offset="100%" stopColor="#C4BDB0" />
              </radialGradient>
            </defs>
            <circle cx="60" cy="24" r="18" fill={`url(#${uid}-cap)`} />
          </g>
        );
    }
  };

  // Glass vessel body geometry
  const renderBody = () => {
    const isDarkBottle = bottle.shape === 'rectilinear' || perfume.id === 'nocturne';
    const neckTop = bottle.cap === 'brass-cylinder' ? 44 : 41;

    if (bottle.shape === 'rectilinear') {
      return (
        <g>
          {/* Neck */}
          <rect x="52" y="42" width="16" height="8" fill={bottle.glassTint} opacity="0.85" />
          {/* Heavy outer glass */}
          <rect
            x="24"
            y="50"
            width="72"
            height="92"
            rx="4"
            fill={bottle.glassTint}
            fillOpacity="0.78"
            stroke="#141414"
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
          {/* Inner liquid */}
          <rect x="28" y="60" width="64" height="72" rx="2" fill={`url(#${uid}-liq)`} />
          {/* Heavy glass base refraction */}
          <rect x="26" y="133" width="68" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.22" />
          {/* Specular side highlights */}
          <rect x="27" y="53" width="3" height="84" rx="1" fill="#FFFFFF" fillOpacity="0.34" />
          <rect x="90" y="53" width="2" height="84" rx="1" fill="#FFFFFF" fillOpacity="0.18" />
          {/* Atomizer tube */}
          <line x1="60" y1="50" x2="60" y2="132" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
        </g>
      );
    }

    if (bottle.shape === 'faceted') {
      return (
        <g>
          {/* Shoulder */}
          <polygon
            points="49,42 71,42 93,60 93,134 83,142 37,142 27,134 27,60"
            fill={bottle.glassTint}
            fillOpacity="0.65"
            stroke="#141414"
            strokeOpacity="0.14"
            strokeWidth="0.8"
          />
          {/* Liquid inside facets */}
          <polygon
            points="31,64 89,64 89,130 80,136 40,136 31,130"
            fill={`url(#${uid}-liq)`}
          />
          {/* Facet bevel lines */}
          <line x1="49" y1="42" x2="39" y2="62" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1" />
          <line x1="71" y1="42" x2="81" y2="62" stroke="#141414" strokeOpacity="0.12" strokeWidth="1" />
          <line x1="39" y1="62" x2="39" y2="138" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1" />
          <line x1="81" y1="62" x2="81" y2="138" stroke="#141414" strokeOpacity="0.1" strokeWidth="1" />
          <line x1="60" y1="42" x2="60" y2="135" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9" />
        </g>
      );
    }

    if (bottle.shape === 'apothecary') {
      return (
        <g>
          {/* Tall slender apothecary silhouette */}
          <path
            d={`M50,${neckTop} L70,${neckTop} L71,52 C84,56 91,63 91,74 L91,134 C91,140 86,143 80,143 L40,143 C34,143 29,140 29,134 L29,74 C29,63 36,56 49,52 Z`}
            fill={bottle.glassTint}
            fillOpacity={perfume.id === 'arcadia' ? 0.88 : 0.7}
            stroke="#141414"
            strokeOpacity="0.14"
            strokeWidth="0.8"
          />
          {/* Liquid fill */}
          <path
            d="M33,69 C33,64 42,59 60,59 C78,59 87,64 87,69 L87,131 C87,135 83,137 78,137 L42,137 C37,137 33,135 33,131 Z"
            fill={`url(#${uid}-liq)`}
          />
          {/* Heavy bottom glass */}
          <rect x="33" y="136" width="54" height="5" rx="2" fill="#FFFFFF" fillOpacity="0.3" />
          {/* Specular glass curves */}
          <path d="M35,66 L35,134" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M85,68 L85,134" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="60" y1={neckTop + 4} x2="60" y2="136" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="0.9" />
        </g>
      );
    }

    if (bottle.shape === 'dome') {
      return (
        <g>
          <path
            d={`M49,${neckTop} L71,${neckTop} L72,53 C86,58 93,69 93,82 L93,133 C93,139 87,142 80,142 L40,142 C33,142 27,139 27,133 L27,82 C27,69 34,58 48,53 Z`}
            fill={bottle.glassTint}
            fillOpacity={isDarkBottle ? 0.9 : 0.84}
            stroke="#141414"
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
          <path
            d="M31,79 C31,69 40,61 60,61 C80,61 89,69 89,79 L89,131 C89,134 85,136 79,136 L41,136 C35,136 31,134 31,131 Z"
            fill={`url(#${uid}-liq)`}
          />
          <rect x="32" y="135" width="56" height="5" rx="2" fill="#FFFFFF" fillOpacity={isDarkBottle ? 0.16 : 0.28} />
          <path d="M33,77 Q33,66 44,58" stroke="#FFFFFF" strokeOpacity="0.42" fill="none" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="33" y1="78" x2="33" y2="133" stroke="#FFFFFF" strokeOpacity="0.34" strokeWidth="1.8" />
          <line x1="60" y1="52" x2="60" y2="135" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="0.9" />
        </g>
      );
    }

    // Default architectural cylinder
    return (
      <g>
        <path
          d="M50,41 L70,41 L70,48 C84,51 92,58 92,68 L92,133 C92,139 86,143 79,143 L41,143 C34,143 28,139 28,133 L28,68 C28,58 36,51 50,48 Z"
          fill={bottle.glassTint}
          fillOpacity="0.65"
          stroke="#141414"
          strokeOpacity="0.14"
          strokeWidth="0.8"
        />
        <rect x="32" y="64" width="56" height="71" rx="3" fill={`url(#${uid}-liq)`} />
        {/* Meniscus line */}
        <ellipse cx="60" cy="64" rx="28" ry="1.8" fill="#FFFFFF" fillOpacity="0.45" />
        {/* Thick glass bottom */}
        <rect x="31" y="134" width="58" height="7" rx="3" fill="#FFFFFF" fillOpacity="0.48" />
        {/* Glass edge reflections */}
        <rect x="31" y="60" width="3.5" height="76" rx="1.5" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="86" y="60" width="2" height="76" rx="1" fill="#FFFFFF" fillOpacity="0.3" />
        <line x1="60" y1="48" x2="60" y2="135" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="0.9" />
      </g>
    );
  };

  // Label rendering
  const renderLabel = () => {
    const isTransparentLabel = bottle.labelBg === 'transparent';
    const labelY = bottle.shape === 'rectilinear' ? 76 : bottle.shape === 'dome' ? 84 : 74;
    const labelH = bottle.shape === 'rectilinear' ? 44 : 46;
    const labelW = bottle.shape === 'rectilinear' ? 54 : 50;
    const labelX = 60 - labelW / 2;

    return (
      <g>
        {!isTransparentLabel && (
          <rect
            x={labelX}
            y={labelY}
            width={labelW}
            height={labelH}
            rx="0.8"
            fill={bottle.labelBg}
            stroke={bottle.labelBorder}
            strokeWidth="0.6"
          />
        )}
        <text
          x="60"
          y={labelY + (isTransparentLabel ? 23 : 20)}
          textAnchor="middle"
          fill={bottle.labelText}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize={name.length > 7 ? '10.5' : '11.5'}
          fontWeight="500"
          letterSpacing="0.06em"
        >
          {name.toUpperCase()}
        </text>
        {!isTransparentLabel && (
          <>
            <text
              x="60"
              y={labelY + 29}
              textAnchor="middle"
              fill={bottle.labelText}
              opacity="0.62"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontSize="4.2"
              letterSpacing="0.16em"
            >
              SILLAGE
            </text>
            <text
              x="60"
              y={labelY + 38}
              textAnchor="middle"
              fill={isExtrait ? '#B89B6A' : bottle.labelText}
              opacity={isExtrait ? '0.95' : '0.55'}
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontSize="4"
              letterSpacing="0.14em"
            >
              {shortConc}
            </text>
          </>
        )}
      </g>
    );
  };

  return (
    <div className={`relative flex flex-col items-center justify-end select-none ${className}`}>
      <svg
        viewBox="0 0 120 156"
        className="w-full h-full overflow-visible drop-shadow-[0_10px_14px_rgba(20,20,20,0.08)]"
        aria-label={`${name} ${concentration} perfume bottle`}
        role="img"
      >
        <defs>
          <linearGradient id={`${uid}-liq`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={bottle.liquidTint} stopOpacity="0.9" />
            <stop offset="55%" stopColor={bottle.liquidTint} stopOpacity="0.78" />
            <stop offset="100%" stopColor={bottle.liquidDeepTint} stopOpacity="0.94" />
          </linearGradient>
        </defs>

        {renderBody()}
        {renderCap()}
        {renderLabel()}
      </svg>

      {showShadow && (
        <div
          aria-hidden="true"
          className="w-[64%] h-2.5 -mt-1.5 rounded-full bg-radial from-[#141414]/22 via-[#141414]/8 to-transparent blur-[2px]"
        />
      )}
    </div>
  );
};
