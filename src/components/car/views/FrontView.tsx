import React from 'react';
import { PartKey } from '../../../types/vehicle.types';
import { PartMarking } from '../partsConfig';
import { CarPartPath } from './CarPartPath';

interface FrontViewProps {
  selectedPart: PartKey | null;
  markings: Record<string, PartMarking>;
  debugMode?: boolean;
  onSelectPart: (key: PartKey) => void;
}

export const FrontView: React.FC<FrontViewProps> = ({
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
      <defs>
        <linearGradient id="bgLightGradFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#e2e8f0" />
        </linearGradient>
      </defs>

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

      {/* Windshield (Para-brisa - non-clickable visual context) */}
      <path
        d="M 160 76 Q 250 70 340 76 L 358 135 Q 250 128 142 135 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="2"
        opacity="0.45"
      />
      {/* Interior silhouette */}
      <path d="M 210 100 Q 250 96 290 100 L 285 118 Q 250 114 215 118 Z" fill="#64748b" opacity="0.4" />

      {/* 2. RETROVISOR ESQUERDO (Driver side / Left - note: on front view, left side is on viewer's right) */}
      {/* Let's keep anatomical car perspective: E = car left (viewer right), D = car right (viewer left) */}
      <CarPartPath
        partKey="mirror_r"
        label="Retrovisor direito"
        d="M 132 105 Q 105 102 98 118 Q 102 132 128 128 L 138 120 Z"
        isSelected={selectedPart === 'mirror_r'}
        marking={markings['mirror_r']}
        debugMode={debugMode}
        centerText={{ x: 114, y: 117 }}
        onSelect={onSelectPart}
      />

      <CarPartPath
        partKey="mirror_l"
        label="Retrovisor esquerdo"
        d="M 368 105 Q 395 102 402 118 Q 398 132 372 128 L 362 120 Z"
        isSelected={selectedPart === 'mirror_l'}
        marking={markings['mirror_l']}
        debugMode={debugMode}
        centerText={{ x: 386, y: 117 }}
        onSelect={onSelectPart}
      />

      {/* 3. PARALAMA DIANTEIRO DIREITO (Viewer Left) */}
      <CarPartPath
        partKey="fender_fr"
        label="Paralama dianteiro direito"
        d="M 142 135 L 115 142 Q 95 160 92 215 L 128 215 L 140 180 L 155 178 Z"
        isSelected={selectedPart === 'fender_fr'}
        marking={markings['fender_fr']}
        debugMode={debugMode}
        centerText={{ x: 118, y: 178 }}
        onSelect={onSelectPart}
      />

      {/* 4. PARALAMA DIANTEIRO ESQUERDO (Viewer Right) */}
      <CarPartPath
        partKey="fender_fl"
        label="Paralama dianteiro esquerdo"
        d="M 358 135 L 385 142 Q 405 160 408 215 L 372 215 L 360 180 L 345 178 Z"
        isSelected={selectedPart === 'fender_fl'}
        marking={markings['fender_fl']}
        debugMode={debugMode}
        centerText={{ x: 382, y: 178 }}
        onSelect={onSelectPart}
      />

      {/* 5. CAPÔ (Hood) */}
      <CarPartPath
        partKey="hood"
        label="Capô"
        d="M 142 135 Q 250 128 358 135 L 345 178 Q 250 172 155 178 Z"
        isSelected={selectedPart === 'hood'}
        marking={markings['hood']}
        debugMode={debugMode}
        centerText={{ x: 250, y: 154 }}
        onSelect={onSelectPart}
      />

      {/* Headlights (Faróis - visual context) */}
      <polygon points="128,182 155,179 160,202 128,206" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
      <polygon points="372,182 345,179 340,202 372,206" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />

      {/* 6. PARA-CHOQUE DIANTEIRO (Front Bumper) */}
      <CarPartPath
        partKey="front_bumper"
        label="Para-choque dianteiro"
        d="M 92 215 L 128 215 L 160 202 Q 250 205 340 202 L 372 215 L 408 215 Q 405 265 375 285 Q 250 292 125 285 Q 95 265 92 215 Z"
        isSelected={selectedPart === 'front_bumper'}
        marking={markings['front_bumper']}
        debugMode={debugMode}
        centerText={{ x: 250, y: 245 }}
        onSelect={onSelectPart}
      />

      {/* Bumper Grille & License Plate placeholder */}
      <rect x="180" y="222" width="140" height="32" rx="4" fill="#1e293b" opacity="0.85" />
      <rect x="210" y="260" width="80" height="18" rx="2" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
      <text x="250" y="272" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">PLACA</text>
    </svg>
  );
};
