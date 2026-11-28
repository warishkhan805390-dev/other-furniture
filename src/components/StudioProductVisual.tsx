import React, { useState } from 'react';
import { Armchair } from 'lucide-react';
import { Product, ProductVariant } from '../types/furniture';

interface StudioProductVisualProps {
  product: Product;
  variant?: ProductVariant;
  className?: string;
}

export const StudioProductVisual: React.FC<StudioProductVisualProps> = ({
  product,
  variant,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const activeVariant = variant ?? product.variants[0];
  const primary = activeVariant?.swatchHex ?? '#4B6342';
  const secondary = activeVariant?.secondaryHex ?? '#32452B';

  if (product.visualKind === 'photo' && product.imageSrc && !imgFailed) {
    return (
      <img
        src={product.imageSrc}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#F7F6F3] flex items-center justify-center p-6 select-none ${className}`}
      role="img"
      aria-label={`${product.name} — ${activeVariant?.name ?? 'Studio view'}`}
    >
      {product.visualKind === 'carol-armchair' && (
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[260px]" fill="none">
          <ellipse cx="160" cy="212" rx="84" ry="10" fill="#E5E2DA" />
          {/* Rear legs */}
          <path d="M108 164 L100 206" stroke="#3D2B1F" strokeWidth="6" strokeLinecap="round" />
          <path d="M212 164 L220 206" stroke="#3D2B1F" strokeWidth="6" strokeLinecap="round" />
          {/* Backrest */}
          <rect x="86" y="42" width="148" height="106" rx="18" fill={primary} />
          {/* Channel tufting */}
          <line x1="122" y1="48" x2="122" y2="142" stroke={secondary} strokeWidth="2.5" opacity="0.55" />
          <line x1="160" y1="48" x2="160" y2="142" stroke={secondary} strokeWidth="2.5" opacity="0.55" />
          <line x1="198" y1="48" x2="198" y2="142" stroke={secondary} strokeWidth="2.5" opacity="0.55" />
          {/* Armrests */}
          <rect x="68" y="92" width="28" height="74" rx="12" fill={secondary} />
          <rect x="224" y="92" width="28" height="74" rx="12" fill={secondary} />
          {/* Seat cushion */}
          <rect x="84" y="128" width="152" height="36" rx="10" fill={primary} />
          <path d="M86 146 H234" stroke={secondary} strokeWidth="2" opacity="0.45" />
          {/* Base rail & front legs */}
          <rect x="82" y="160" width="156" height="8" rx="3" fill="#4A3525" />
          <path d="M92 168 L84 210" stroke="#4A3525" strokeWidth="7" strokeLinecap="round" />
          <path d="M228 168 L236 210" stroke="#4A3525" strokeWidth="7" strokeLinecap="round" />
        </svg>
      )}

      {product.visualKind === 'lyra-chair' && (
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[260px]" fill="none">
          <ellipse cx="160" cy="214" rx="74" ry="9" fill="#E5E2DA" />
          {/* Rear cylindrical legs */}
          <rect x="108" y="146" width="18" height="62" rx="9" fill={secondary} />
          <rect x="194" y="146" width="18" height="62" rx="9" fill={secondary} />
          {/* Arched backrest */}
          <path
            d="M104 140 V92 C104 54 216 54 216 92 V140"
            stroke={primary}
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M104 140 V92 C104 54 216 54 216 92 V140"
            stroke={secondary}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.35"
          />
          {/* Deep rounded boucle seat */}
          <rect x="92" y="132" width="136" height="38" rx="19" fill={primary} />
          <rect x="92" y="132" width="136" height="38" rx="19" stroke={secondary} strokeWidth="1.5" opacity="0.4" />
          {/* Front cylindrical legs */}
          <rect x="98" y="156" width="22" height="58" rx="11" fill={primary} stroke={secondary} strokeWidth="1.5" />
          <rect x="200" y="156" width="22" height="58" rx="11" fill={primary} stroke={secondary} strokeWidth="1.5" />
        </svg>
      )}

      {product.visualKind === 'soren-sofa' && (
        <svg viewBox="0 0 340 220" className="w-full h-full max-w-[290px]" fill="none">
          <ellipse cx="170" cy="186" rx="128" ry="10" fill="#E5E2DA" />
          {/* Legs */}
          <path d="M52 152 L46 184" stroke="#3D2B1F" strokeWidth="6" strokeLinecap="round" />
          <path d="M288 152 L294 184" stroke="#3D2B1F" strokeWidth="6" strokeLinecap="round" />
          {/* Backrest */}
          <rect x="44" y="68" width="252" height="62" rx="12" fill={secondary} />
          {/* Three back cushions */}
          <rect x="52" y="74" width="76" height="52" rx="8" fill={primary} />
          <rect x="132" y="74" width="76" height="52" rx="8" fill={primary} />
          <rect x="212" y="74" width="76" height="52" rx="8" fill={primary} />
          {/* Armrests */}
          <rect x="30" y="94" width="24" height="56" rx="9" fill={secondary} />
          <rect x="286" y="94" width="24" height="56" rx="9" fill={secondary} />
          {/* Seat cushions */}
          <rect x="50" y="122" width="118" height="26" rx="7" fill={primary} stroke={secondary} strokeWidth="1.5" />
          <rect x="172" y="122" width="118" height="26" rx="7" fill={primary} stroke={secondary} strokeWidth="1.5" />
          {/* Oak plinth */}
          <rect x="42" y="148" width="256" height="8" rx="3" fill="#5D4432" />
        </svg>
      )}

      {product.visualKind === 'nonna-table' && (
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[260px]" fill="none">
          <ellipse cx="160" cy="208" rx="92" ry="11" fill="#E5E2DA" />
          {/* Pedestal base */}
          <path d="M138 112 L124 202 H196 L182 112 Z" fill={secondary} />
          <ellipse cx="160" cy="202" rx="44" ry="8" fill={secondary} />
          {/* Tabletop */}
          <ellipse cx="160" cy="96" rx="112" ry="26" fill={primary} />
          <path d="M48 96 V106 C48 120 98 132 160 132 C222 132 272 120 272 106 V96" fill={secondary} />
          <ellipse cx="160" cy="96" rx="112" ry="24" fill={primary} />
          {/* Subtle wood grain lines */}
          <path d="M84 94 Q160 88 236 94" stroke={secondary} strokeWidth="1.2" opacity="0.35" />
          <path d="M98 102 Q160 98 222 102" stroke={secondary} strokeWidth="1.2" opacity="0.3" />
        </svg>
      )}

      {product.visualKind === 'bari-chair' && (
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[250px]" fill="none">
          <ellipse cx="160" cy="212" rx="68" ry="9" fill="#E5E2DA" />
          {/* Back legs */}
          <path d="M116 56 L110 206" stroke={secondary} strokeWidth="8" strokeLinecap="round" />
          <path d="M204 56 L210 206" stroke={secondary} strokeWidth="8" strokeLinecap="round" />
          {/* Curved backrest */}
          <path d="M104 62 Q160 48 216 62 L212 96 Q160 84 108 96 Z" fill={primary} />
          {/* Seat */}
          <path d="M102 136 H218 L224 148 H96 Z" fill={primary} />
          <rect x="96" y="146" width="128" height="7" rx="3" fill={secondary} />
          {/* Front legs */}
          <path d="M104 152 L96 210" stroke={primary} strokeWidth="8" strokeLinecap="round" />
          <path d="M216 152 L224 210" stroke={primary} strokeWidth="8" strokeLinecap="round" />
        </svg>
      )}

      {product.visualKind === 'kobe-table' && (
        <svg viewBox="0 0 340 220" className="w-full h-full max-w-[280px]" fill="none">
          <ellipse cx="170" cy="186" rx="126" ry="10" fill="#E5E2DA" />
          {/* Recessed trestle legs */}
          <rect x="76" y="102" width="16" height="82" rx="3" fill={secondary} />
          <rect x="248" y="102" width="16" height="82" rx="3" fill={secondary} />
          <rect x="86" y="152" width="168" height="8" rx="2" fill={secondary} opacity="0.8" />
          {/* Wide oak plank top */}
          <path d="M36 96 L56 76 H284 L304 96 Z" fill={primary} />
          <rect x="36" y="96" width="268" height="12" rx="2" fill={secondary} />
        </svg>
      )}

      {product.visualKind === 'akari-pendant' && (
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="160" cy="214" rx="54" ry="8" fill="#E5E2DA" />
          {/* Cord */}
          <line x1="160" y1="16" x2="160" y2="54" stroke="#2D2C2A" strokeWidth="2.5" />
          <rect x="150" y="50" width="20" height="8" rx="2" fill="#2D2C2A" />
          {/* Lantern body */}
          <path
            d="M140 58 C120 82 96 104 96 134 C96 168 124 186 160 186 C196 186 224 168 224 134 C224 104 200 82 180 58 Z"
            fill={primary}
            stroke={secondary}
            strokeWidth="2"
          />
          {/* Fine bamboo ribs */}
          <path d="M110 104 Q160 112 210 104" stroke={secondary} strokeWidth="1" opacity="0.6" />
          <path d="M98 130 Q160 140 222 130" stroke={secondary} strokeWidth="1" opacity="0.6" />
          <path d="M106 156 Q160 166 214 156" stroke={secondary} strokeWidth="1" opacity="0.6" />
          <rect x="148" y="185" width="24" height="5" rx="2" fill="#2D2C2A" />
        </svg>
      )}

      {product.visualKind === 'photo' && (
        <div className="flex flex-col items-center gap-2 text-[#6F6D68]">
          <Armchair className="w-10 h-10 stroke-[1.25]" />
          <span className="text-xs font-medium">{product.name}</span>
        </div>
      )}
    </div>
  );
};
