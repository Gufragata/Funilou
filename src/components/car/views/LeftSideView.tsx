import React from 'react';
import { PartKey } from '../../../types/vehicle.types';
import { PartMarking } from '../partsConfig';
import { CarPartPath } from './CarPartPath';

interface LeftSideViewProps {
  selectedPart: PartKey | null;
  markings: Record<string, PartMarking>;
  debugMode?: boolean;
  onSelectPart: (key: PartKey) => void;
}

export const LeftSideView: React.FC<LeftSideViewProps> = ({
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

      {/* Wheels / Tires (Rear wheel at ~145, Front wheel at ~455) */}
      <g>
        {/* Rear Wheel (Left side, facing right) */}
        <circle cx="145" cy="182" r="38" fill="#1e293b" />
        <circle cx="145" cy="182" r="24" fill="#64748b" stroke="#cbd5e1" strokeWidth="3" />
        <circle cx="145" cy="182" r="8" fill="#0f172a" />

        {/* Front Wheel */}
        <circle cx="455" cy="182" r="38" fill="#1e293b" />
        <circle cx="455" cy="182" r="24" fill="#64748b" stroke="#cbd5e1" strokeWidth="3" />
        <circle cx="455" cy="182" r="8" fill="#0f172a" />
      </g>

      {/* 1. TETO (Roof) */}
      <CarPartPath
        partKey="roof"
        label="Teto"
        d="M 395 38 Q 300 32 210 38 L 202 50 Q 300 44 402 50 Z"
        isSelected={selectedPart === 'roof'}
        marking={markings['roof']}
        debugMode={debugMode}
        centerText={{ x: 302, y: 42 }}
        onSelect={onSelectPart}
      />

      {/* Windows (Janelas - visual context) */}
      <path
        d="M 385 52 L 315 52 L 315 96 L 435 96 Q 410 68 385 52 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path
        d="M 308 52 L 215 52 Q 182 72 165 96 L 308 96 Z"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* 2. LATERAL / COLUNA / SOLEIRA ESQUERDA */}
      <CarPartPath
        partKey="side_panel_l"
        label="Lateral traseira / Colunas"
        d="M 402 50 L 385 52 Q 410 68 435 96 L 425 100 L 405 98 L 315 98 L 308 98 L 165 98 Q 145 108 132 118 L 115 118 L 75 125 L 70 148 L 110 148 Q 108 182 145 182 Q 182 182 182 148 L 230 148 L 230 188 L 370 188 L 370 148 L 418 148 Q 418 182 455 182 Q 492 182 492 148 L 518 148 L 518 125 Z"
        isSelected={selectedPart === 'side_panel_l'}
        marking={markings['side_panel_l']}
        debugMode={debugMode}
        centerText={{ x: 260, y: 80 }}
        onSelect={onSelectPart}
      />

      {/* 3. PARALAMA TRASEIRO ESQUERDO */}
      <CarPartPath
        partKey="fender_rl"
        label="Paralama traseiro esquerdo"
        d="M 215 98 L 115 118 L 85 125 L 82 152 L 108 152 Q 108 182 145 182 Q 182 182 182 152 L 215 152 L 215 186 L 182 186 Z"
        isSelected={selectedPart === 'fender_rl'}
        marking={markings['fender_rl']}
        debugMode={debugMode}
        centerText={{ x: 150, y: 135 }}
        onSelect={onSelectPart}
      />

      {/* 4. PARA-CHOQUE TRASEIRO (Lateral) */}
      <CarPartPath
        partKey="rear_bumper"
        label="Para-choque traseiro (lateral)"
        d="M 85 125 Q 45 130 42 158 L 55 186 L 108 186 L 108 152 L 82 152 Z"
        isSelected={selectedPart === 'rear_bumper'}
        marking={markings['rear_bumper']}
        debugMode={debugMode}
        centerText={{ x: 68, y: 156 }}
        onSelect={onSelectPart}
      />

      {/* 5. PORTA TRASEIRA ESQUERDA */}
      <CarPartPath
        partKey="door_rl"
        label="Porta traseira esquerda"
        d="M 315 98 L 215 98 L 215 186 L 315 186 Z"
        isSelected={selectedPart === 'door_rl'}
        marking={markings['door_rl']}
        debugMode={debugMode}
        centerText={{ x: 265, y: 142 }}
        onSelect={onSelectPart}
      />
      {/* Handle */}
      <rect x="234" y="112" width="16" height="4" rx="2" fill="#475569" />

      {/* 6. PORTA DIANTEIRA ESQUERDA */}
      <CarPartPath
        partKey="door_fl"
        label="Porta dianteira esquerda"
        d="M 425 100 L 315 98 L 315 186 L 405 186 L 418 148 L 425 100 Z"
        isSelected={selectedPart === 'door_fl'}
        marking={markings['door_fl']}
        debugMode={debugMode}
        centerText={{ x: 368, y: 142 }}
        onSelect={onSelectPart}
      />
      {/* Handle */}
      <rect x="334" y="112" width="16" height="4" rx="2" fill="#475569" />

      {/* 7. PARALAMA DIANTEIRO ESQUERDO */}
      <CarPartPath
        partKey="fender_fl"
        label="Paralama dianteiro esquerdo"
        d="M 528 125 L 425 100 L 418 148 Q 418 182 455 182 Q 492 182 492 148 L 528 148 Z"
        isSelected={selectedPart === 'fender_fl'}
        marking={markings['fender_fl']}
        debugMode={debugMode}
        centerText={{ x: 465, y: 132 }}
        onSelect={onSelectPart}
      />

      {/* 8. PARA-CHOQUE DIANTEIRO (Lateral) */}
      <CarPartPath
        partKey="front_bumper"
        label="Para-choque dianteiro (lateral)"
        d="M 560 138 Q 558 126 528 125 L 528 148 L 492 148 L 495 182 L 520 182 L 560 170 Z"
        isSelected={selectedPart === 'front_bumper'}
        marking={markings['front_bumper']}
        debugMode={debugMode}
        centerText={{ x: 538, y: 152 }}
        onSelect={onSelectPart}
      />

      {/* 9. RETROVISOR ESQUERDO */}
      <CarPartPath
        partKey="mirror_l"
        label="Retrovisor esquerdo"
        d="M 412 92 Q 430 88 435 98 Q 430 108 410 104 Z"
        isSelected={selectedPart === 'mirror_l'}
        marking={markings['mirror_l']}
        debugMode={debugMode}
        centerText={{ x: 422, y: 97 }}
        onSelect={onSelectPart}
      />
    </svg>
  );
};
