import React from 'react';
import { PartKey } from '../../../types/vehicle.types';
import { PartMarking } from '../partsConfig';
import { CarPartPath } from './CarPartPath';

interface RightSideViewProps {
  selectedPart: PartKey | null;
  markings: Record<string, PartMarking>;
  debugMode?: boolean;
  onSelectPart: (key: PartKey) => void;
}

export const RightSideView: React.FC<RightSideViewProps> = ({
  selectedPart,
  markings,
  debugMode = false,
  onSelectPart,
}) => {
  return (
    <svg
      viewBox="0 0 600 240"
      className="w-full h-auto max-h-[360px] mx-auto select-none"
    >
      {/* Ground shadow */}
      <ellipse cx="300" cy="225" rx="270" ry="12" fill="#cbd5e1" opacity="0.6" />

      {/* Wheels / Tires (Front wheel at ~140, Rear wheel at ~460) */}
      <g>
        {/* Front Wheel */}
        <circle cx="145" cy="182" r="38" fill="#1e293b" />
        <circle cx="145" cy="182" r="24" fill="#64748b" stroke="#cbd5e1" strokeWidth="3" />
        <circle cx="145" cy="182" r="8" fill="#0f172a" />

        {/* Rear Wheel */}
        <circle cx="455" cy="182" r="38" fill="#1e293b" />
        <circle cx="455" cy="182" r="24" fill="#64748b" stroke="#cbd5e1" strokeWidth="3" />
        <circle cx="455" cy="182" r="8" fill="#0f172a" />
      </g>

      {/* 1. TETO (Roof) */}
      <CarPartPath
        partKey="roof"
        label="Teto"
        d="M 205 38 Q 300 32 390 38 L 398 50 Q 300 44 198 50 Z"
        isSelected={selectedPart === 'roof'}
        marking={markings['roof']}
        debugMode={debugMode}
        centerText={{ x: 298, y: 42 }}
        onSelect={onSelectPart}
      />

      {/* Windows (Janelas - visual context) */}
      <path
        d="M 215 52 L 285 52 L 285 96 L 165 96 Q 190 68 215 52 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path
        d="M 292 52 L 385 52 Q 418 72 435 96 L 292 96 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* 2. LATERAL / COLUNA / SOLEIRA (Side Panel Right) */}
      <CarPartPath
        partKey="side_panel_r"
        label="Lateral traseira / Colunas"
        d="M 198 50 L 215 52 Q 190 68 165 96 L 175 100 L 195 98 L 285 98 L 292 98 L 435 98 Q 455 108 468 118 L 485 118 L 525 125 L 530 148 L 490 148 Q 492 182 455 182 Q 418 182 418 148 L 370 148 L 370 188 L 230 188 L 230 148 L 182 148 Q 182 182 145 182 Q 108 182 108 148 L 82 148 L 82 125 Z"
        isSelected={selectedPart === 'side_panel_r'}
        marking={markings['side_panel_r']}
        debugMode={debugMode}
        centerText={{ x: 340, y: 80 }}
        onSelect={onSelectPart}
      />

      {/* 3. PARALAMA DIANTEIRO DIREITO (Front right fender) */}
      <CarPartPath
        partKey="fender_fr"
        label="Paralama dianteiro direito"
        d="M 72 125 L 175 100 L 182 148 Q 182 182 145 182 Q 108 182 108 148 L 72 148 Z"
        isSelected={selectedPart === 'fender_fr'}
        marking={markings['fender_fr']}
        debugMode={debugMode}
        centerText={{ x: 135, y: 132 }}
        onSelect={onSelectPart}
      />

      {/* 4. PARA-CHOQUE DIANTEIRO (Lateral) */}
      <CarPartPath
        partKey="front_bumper"
        label="Para-choque dianteiro (lateral)"
        d="M 40 138 Q 42 126 72 125 L 72 148 L 108 148 L 105 182 L 80 182 L 40 170 Z"
        isSelected={selectedPart === 'front_bumper'}
        marking={markings['front_bumper']}
        debugMode={debugMode}
        centerText={{ x: 62, y: 152 }}
        onSelect={onSelectPart}
      />

      {/* 5. PORTA DIANTEIRA DIREITA */}
      <CarPartPath
        partKey="door_fr"
        label="Porta dianteira direita"
        d="M 175 100 L 285 98 L 285 186 L 195 186 L 182 148 L 175 100 Z"
        isSelected={selectedPart === 'door_fr'}
        marking={markings['door_fr']}
        debugMode={debugMode}
        centerText={{ x: 232, y: 142 }}
        onSelect={onSelectPart}
      />
      {/* Door handle front */}
      <rect x="250" y="112" width="16" height="4" rx="2" fill="#475569" />

      {/* 6. PORTA TRASEIRA DIREITA */}
      <CarPartPath
        partKey="door_rr"
        label="Porta traseira direita"
        d="M 285 98 L 385 98 L 385 186 L 285 186 Z"
        isSelected={selectedPart === 'door_rr'}
        marking={markings['door_rr']}
        debugMode={debugMode}
        centerText={{ x: 335, y: 142 }}
        onSelect={onSelectPart}
      />
      {/* Door handle rear */}
      <rect x="350" y="112" width="16" height="4" rx="2" fill="#475569" />

      {/* 7. PARALAMA TRASEIRO DIREITO */}
      <CarPartPath
        partKey="fender_rr"
        label="Paralama traseiro direito"
        d="M 385 98 L 485 118 L 515 125 L 518 152 L 492 152 Q 492 182 455 182 Q 418 182 418 152 L 385 152 L 385 186 L 418 186 Z"
        isSelected={selectedPart === 'fender_rr'}
        marking={markings['fender_rr']}
        debugMode={debugMode}
        centerText={{ x: 450, y: 135 }}
        onSelect={onSelectPart}
      />

      {/* 8. PARA-CHOQUE TRASEIRO (Lateral) */}
      <CarPartPath
        partKey="rear_bumper"
        label="Para-choque traseiro (lateral)"
        d="M 515 125 Q 555 130 558 158 L 545 186 L 492 186 L 492 152 L 518 152 Z"
        isSelected={selectedPart === 'rear_bumper'}
        marking={markings['rear_bumper']}
        debugMode={debugMode}
        centerText={{ x: 532, y: 156 }}
        onSelect={onSelectPart}
      />

      {/* 9. RETROVISOR DIREITO */}
      <CarPartPath
        partKey="mirror_r"
        label="Retrovisor direito"
        d="M 188 92 Q 170 88 165 98 Q 170 108 190 104 Z"
        isSelected={selectedPart === 'mirror_r'}
        marking={markings['mirror_r']}
        debugMode={debugMode}
        centerText={{ x: 178, y: 97 }}
        onSelect={onSelectPart}
      />
    </svg>
  );
};
