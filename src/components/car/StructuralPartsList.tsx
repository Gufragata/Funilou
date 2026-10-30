import React from 'react';
import { ShieldAlert, Check, Plus } from 'lucide-react';
import { PartKey } from '../../types/vehicle.types';
import { PARTS_CONFIG, PartMarking } from './partsConfig';
import { formatCurrencyBRL } from '../../lib/formatters';

interface StructuralPartsListProps {
  markings: Record<string, PartMarking>;
  onSelectPart: (key: PartKey) => void;
}

export const StructuralPartsList: React.FC<StructuralPartsListProps> = ({
  markings,
  onSelectPart,
}) => {
  const structuralParts = Object.values(PARTS_CONFIG).filter(p => p.isStructural);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
            <ShieldAlert size={18} />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Peças Estruturais (Não visíveis no exterior)
            </h3>
            <p className="text-xs text-slate-400">
              Longarinas, assoalho, caixas de ar e estepe, painéis internos
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        {structuralParts.map(part => {
          const marking = markings[part.key];
          const isMarked = Boolean(marking && (marking.description || marking.quickActions.length > 0));

          return (
            <button
              key={part.key}
              type="button"
              onClick={() => onSelectPart(part.key)}
              className={`
                flex items-center justify-between p-3 rounded-xl border text-left transition-all select-none touch-press
                ${isMarked
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                  : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'}
              `}
            >
              <div className="min-w-0 pr-2">
                <span className="text-sm font-semibold block truncate">
                  {part.name}
                </span>
                {isMarked ? (
                  <span className="text-xs text-amber-300/90 block truncate mt-0.5">
                    {marking.description || marking.quickActions.join(', ')}
                    {marking.price ? ` • ${formatCurrencyBRL(marking.price)}` : ''}
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500 block">Sem avarias apontadas</span>
                )}
              </div>

              <div className="flex-shrink-0">
                {isMarked ? (
                  <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs shadow-sm">
                    <Check size={14} />
                  </span>
                ) : (
                  <span className="w-7 h-7 rounded-lg bg-slate-800 text-slate-400 flex items-center justify-center hover:text-white">
                    <Plus size={15} />
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
