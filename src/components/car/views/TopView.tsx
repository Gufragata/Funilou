import React from 'react';
import { PartKey } from '../../../types/vehicle.types';
import { PartMarking } from '../partsConfig';
import { CarPartPath } from './CarPartPath';

interface TopViewProps {
  selectedPart: PartKey | null;
  markings: Record<string, PartMarking>;
  debugMode?: boolean;
  onSelectPart: (key: PartKey) => void;
}

export const TopView: React.FC<TopViewProps> = ({
  selectedPart,
  markings,
  debugMode = false,
  onSelectPart,
}) => {
  return (
    <svg
      viewBox="0 0 320 540"
      className="w-full h-auto max-h-[380px] mx-auto select-none"
    >
      {/* Ground shadow */}
      <ellipse cx="160" cy="270" rx="135" ry="245" fill="#cbd5e1" opacity="0.5" />

      {/* 1. PARA-CHOQUE DIANTEIRO (Top edge) */}
      <CarPartPath
        partKey="front_bumper"
        label="Para-choque dianteiro"
        d="M 68 45 Q 160 25 252 45 L 255 60 Q 160 48 65 60 Z"
        isSelected={selectedPart === 'front_bumper'}
        marking={markings['front_bumper']}
        debugMode={debugMode}
        centerText={{ x: 160, y: 44 }}
        onSelect={onSelectPart}
      />

      {/* 2. PARALAMA DIANTEIRO DIREITO (Viewer Left on top view looking front-up) */}
      {/* Anatomical: car right is on viewer left, car left is on viewer right */}
      <CarPartPath
        partKey="fender_fr"
        label="Paralama dianteiro direito"
        d="M 65 60 L 92 68 L 92 148 L 52 148 Q 50 100 65 60 Z"
        isSelected={selectedPart === 'fender_fr'}
        marking={markings['fender_fr']}
        debugMode={debugMode}
        centerText={{ x: 70, y: 108 }}
        onSelect={onSelectPart}
      />

      {/* 3. PARALAMA DIANTEIRO ESQUERDO (Viewer Right) */}
      <CarPartPath
        partKey="fender_fl"
        label="Paralama dianteiro esquerdo"
        d="M 255 60 L 228 68 L 228 148 L 268 148 Q 270 100 255 60 Z"
        isSelected={selectedPart === 'fender_fl'}
        marking={markings['fender_fl']}
        debugMode={debugMode}
        centerText={{ x: 250, y: 108 }}
        onSelect={onSelectPart}
      />

      {/* 4. CAPÔ (Hood) */}
      <CarPartPath
        partKey="hood"
        label="Capô"
        d="M 92 68 Q 160 56 228 68 L 220 148 Q 160 144 100 148 Z"
        isSelected={selectedPart === 'hood'}
        marking={markings['hood']}
        debugMode={debugMode}
        centerText={{ x: 160, y: 108 }}
        onSelect={onSelectPart}
      />

      {/* 5. RETROVISORES */}
      <CarPartPath
        partKey="mirror_r"
        label="Retrovisor direito"
        d="M 50 142 Q 22 140 20 156 Q 25 168 50 162 Z"
        isSelected={selectedPart === 'mirror_r'}
        marking={markings['mirror_r']}
        debugMode={debugMode}
        centerText={{ x: 34, y: 153 }}
        onSelect={onSelectPart}
      />

      <CarPartPath
        partKey="mirror_l"
        label="Retrovisor esquerdo"
        d="M 270 142 Q 298 140 300 156 Q 295 168 270 162 Z"
        isSelected={selectedPart === 'mirror_l'}
        marking={markings['mirror_l']}
        debugMode={debugMode}
        centerText={{ x: 286, y: 153 }}
        onSelect={onSelectPart}
      />

      {/* Front Windshield (Vidro dianteiro) */}
      <path
        d="M 100 148 L 88 195 L 232 195 L 220 148 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* 6. TETO (Roof) */}
      <CarPartPath
        partKey="roof"
        label="Teto"
        d="M 88 195 L 82 355 L 238 355 L 232 195 Z"
        isSelected={selectedPart === 'roof'}
        marking={markings['roof']}
        debugMode={debugMode}
        centerText={{ x: 160, y: 275 }}
        onSelect={onSelectPart}
      />

      {/* Rear Window (Vidro traseiro) */}
      <path
        d="M 82 355 L 94 402 L 226 402 L 238 355 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* 7. PARALAMA TRASEIRO DIREITO (Viewer Left) */}
      <CarPartPath
        partKey="fender_rr"
        label="Paralama traseiro direito"
        d="M 52 350 L 94 402 L 94 478 L 56 478 Q 48 420 52 350 Z"
        isSelected={selectedPart === 'fender_rr'}
        marking={markings['fender_rr']}
        debugMode={debugMode}
        centerText={{ x: 70, y: 435 }}
        onSelect={onSelectPart}
      />

      {/* 8. PARALAMA TRASEIRO ESQUERDO (Viewer Right) */}
      <CarPartPath
        partKey="fender_rl"
        label="Paralama traseiro esquerdo"
        d="M 268 350 L 226 402 L 226 478 L 264 478 Q 272 420 268 350 Z"
        isSelected={selectedPart === 'fender_rl'}
        marking={markings['fender_rl']}
        debugMode={debugMode}
        centerText={{ x: 250, y: 435 }}
        onSelect={onSelectPart}
      />

      {/* 9. TAMPA DO PORTA-MALAS (Trunk Lid) */}
      <CarPartPath
        partKey="trunk_lid"
        label="Tampa do porta-malas"
        d="M 94 402 L 94 478 Q 160 488 226 478 L 226 402 Z"
        isSelected={selectedPart === 'trunk_lid'}
        marking={markings['trunk_lid']}
        debugMode={debugMode}
        centerText={{ x: 160, y: 440 }}
        onSelect={onSelectPart}
      />

      {/* 10. PARA-CHOQUE TRASEIRO (Bottom edge) */}
      <CarPartPath
        partKey="rear_bumper"
        label="Para-choque traseiro"
        d="M 56 478 Q 160 495 264 478 L 260 495 Q 160 515 60 495 Z"
        isSelected={selectedPart === 'rear_bumper'}
        marking={markings['rear_bumper']}
        debugMode={debugMode}
        centerText={{ x: 160, y: 498 }}
        onSelect={onSelectPart}
      />
    </svg>
  );
};
