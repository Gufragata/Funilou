import React from 'react';
import { PartKey } from '../../../types/vehicle.types';
import { PartMarking } from '../partsConfig';

interface CarPartPathProps {
  partKey: PartKey;
  label: string;
  d: string;
  isSelected: boolean;
  marking?: PartMarking;
  debugMode?: boolean;
  centerText?: { x: number; y: number };
  onSelect: (key: PartKey) => void;
  className?: string;
}

export const CarPartPath: React.FC<CarPartPathProps> = ({
  partKey,
  label,
  d,
  isSelected,
  marking,
  debugMode = false,
  centerText,
  onSelect,
  className = '',
}) => {
  const isMarked = Boolean(marking && (marking.description || marking.quickActions.length > 0));

  // Determine fill & stroke
  let fillColor = '#f8fafc'; // default clean body panel
  let strokeColor = '#334155'; // default silhouette dark stroke
  let strokeWidth = 2.5;

  if (isMarked) {
    fillColor = '#fed7aa'; // amber/orange tint for damaged part
    strokeColor = '#ea580c';
    strokeWidth = 3;
  }

  if (isSelected) {
    fillColor = isMarked ? '#fdba74' : '#bae6fd'; // sky tint when active
    strokeColor = '#0284c7';
    strokeWidth = 3.5;
  }

  if (debugMode) {
    strokeColor = isSelected ? '#ef4444' : '#0284c7';
    strokeWidth = 2;
  }

  return (
    <g
      id={`group-${partKey}`}
      data-part={partKey}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(partKey);
      }}
      className={`cursor-pointer group select-none transition-all duration-150 ${className}`}
    >
      <path
        id={`part-${partKey}`}
        data-part={partKey}
        d={d}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        className="group-hover:fill-sky-100/90 group-hover:stroke-sky-600 transition-colors duration-150"
      >
        <title>{label}</title>
      </path>

      {/* Debug mode label */}
      {debugMode && centerText && (
        <text
          x={centerText.x}
          y={centerText.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="10"
          fontWeight="bold"
          fill="#ef4444"
          className="pointer-events-none select-none"
        >
          {partKey}
        </text>
      )}

      {/* Marking indicator badge (count & icon) */}
      {isMarked && centerText && !debugMode && (
        <g className="pointer-events-none animate-bounce-subtle">
          <circle
            cx={centerText.x}
            cy={centerText.y}
            r="12"
            fill="#ea580c"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <text
            x={centerText.x}
            y={centerText.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="10"
            fontWeight="bold"
            fill="#ffffff"
          >
            !
          </text>
        </g>
      )}
    </g>
  );
};
