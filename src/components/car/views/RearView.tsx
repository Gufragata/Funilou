import React from 'react';
import { PartKey } from '../../../types/vehicle.types';
import { PartMarking } from '../partsConfig';
import { CarPartPath } from './CarPartPath';

interface RearViewProps {
  selectedPart: PartKey | null;
  markings: Record<string, PartMarking>;
  debugMode?: boolean;
  onSelectPart: (key: PartKey) => void;
}

export const RearView: React.FC<RearViewProps> = ({
  selectedPart,
  markings,
  debugMode = false,
  onSelectPart,
}) => {
  return (
    <svg
      viewBox="0 0 500 320"
      className="w-full h-auto max-h-[360px] mx-auto select-none"
    >
      {/* Ground shadow */}
      <ellipse cx="250" cy="298" rx="195" ry="14" fill="#cbd5e1" opacity="0.6" />

      {/* Tires / Wheels behind bumper */}
      <rect x="85" y="230" width="34" height="65" rx="10" fill="#1e293b" />
      <rect x="381" y="230" width="34" height="65" rx="10" fill="#1e293b" />

      {/* 1. TETO (Roof) */}
      <CarPartPath
        partKey="roof"
        label="Teto"
        d="M 175 48 Q 250 40 325 48 L 340 76 Q 250 70 160 76 Z"
        isSelected={selectedPart === 'roof'}
        marking={markings['roof']}
        debugMode={debugMode}
        centerText={{ x: 250, y: 58 }}
        onSelect={onSelectPart}
      />

      {/* Rear Window (Vidro traseiro - non-clickable visual context) */}
      <path
        d="M 160 76 Q 250 70 340 76 L 362 142 Q 250 134 138 142 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="2"
        opacity="0.45"
      />

      {/* 2. RETROVISORES (Side mirrors visible from back) */}
      {/* Looking from behind: Left mirror is on viewer's Left, Right mirror is on viewer's Right */}
      <CarPartPath
        partKey="mirror_l"
        label="Retrovisor esquerdo"
        d="M 132 108 Q 105 105 98 120 Q 102 134 128 130 L 138 122 Z"
        isSelected={selectedPart === 'mirror_l'}
        marking={markings['mirror_l']}
        debugMode={debugMode}
        centerText={{ x: 114, y: 119 }}
        onSelect={onSelectPart}
      />

      <CarPartPath
        partKey="mirror_r"
        label="Retrovisor direito"
        d="M 368 108 Q 395 105 402 120 Q 398 134 372 130 L 362 122 Z"
        isSelected={selectedPart === 'mirror_r'}
        marking={markings['mirror_r']}
        debugMode={debugMode}
        centerText={{ x: 386, y: 119 }}
        onSelect={onSelectPart}
      />

      {/* 3. PARALAMA TRASEIRO ESQUERDO (Viewer Left) */}
      <CarPartPath
        partKey="fender_rl"
        label="Paralama traseiro esquerdo"
        d="M 138 142 L 112 148 Q 92 165 90 220 L 126 220 L 140 185 L 160 182 Z"
        isSelected={selectedPart === 'fender_rl'}
        marking={markings['fender_rl']}
        debugMode={debugMode}
        centerText={{ x: 116, y: 182 }}
        onSelect={onSelectPart}
      />

      {/* 4. PARALAMA TRASEIRO DIREITO (Viewer Right) */}
      <CarPartPath
        partKey="fender_rr"
        label="Paralama traseiro direito"
        d="M 362 142 L 388 148 Q 408 165 410 220 L 374 220 L 360 185 L 340 182 Z"
        isSelected={selectedPart === 'fender_rr'}
        marking={markings['fender_rr']}
        debugMode={debugMode}
        centerText={{ x: 384, y: 182 }}
        onSelect={onSelectPart}
      />

      {/* 5. TAMPA DO PORTA-MALAS (Trunk Lid) */}
      <CarPartPath
        partKey="trunk_lid"
        label="Tampa do porta-malas"
        d="M 138 142 Q 250 134 362 142 L 350 205 Q 250 208 150 205 Z"
        isSelected={selectedPart === 'trunk_lid'}
        marking={markings['trunk_lid']}
        debugMode={debugMode}
        centerText={{ x: 250, y: 172 }}
        onSelect={onSelectPart}
      />

      {/* Tail lights (Lanternas traseiras - visual context) */}
      <polygon points="126,186 160,182 152,206 126,206" fill="#f87171" stroke="#dc2626" strokeWidth="1.5" />
      <polygon points="374,186 340,182 348,206 374,206" fill="#f87171" stroke="#dc2626" strokeWidth="1.5" />

      {/* 6. PARA-CHOQUE TRASEIRO (Rear Bumper) */}
      <CarPartPath
        partKey="rear_bumper"
        label="Para-choque traseiro"
        d="M 90 220 L 126 220 L 150 205 Q 250 208 350 205 L 374 220 L 410 220 Q 406 268 376 288 Q 250 295 124 288 Q 94 268 90 220 Z"
        isSelected={selectedPart === 'rear_bumper'}
        marking={markings['rear_bumper']}
        debugMode={debugMode}
        centerText={{ x: 250, y: 248 }}
        onSelect={onSelectPart}
      />

      {/* License plate and reflectors */}
      <rect x="210" y="240" width="80" height="20" rx="2" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
      <text x="250" y="254" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">PLACA</text>
      <rect x="135" y="256" width="28" height="6" rx="2" fill="#ef4444" />
      <rect x="337" y="256" width="28" height="6" rx="2" fill="#ef4444" />
    </svg>
  );
};
