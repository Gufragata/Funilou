import React from 'react';
import { ClipboardList, Edit3, Trash2, Camera } from 'lucide-react';
import { PartKey } from '../../types/vehicle.types';
import { PartMarking, PARTS_CONFIG, QUICK_DAMAGE_ACTIONS } from './partsConfig';
import { formatCurrencyBRL } from '../../lib/formatters';

interface MarkedPartsSummaryProps {
  markings: Record<string, PartMarking>;
  onEditPart: (key: PartKey) => void;
  onRemovePart: (key: PartKey) => void;
}

export const MarkedPartsSummary: React.FC<MarkedPartsSummaryProps> = ({
  markings,
  onEditPart,
  onRemovePart,
}) => {
  const markedList = Object.values(markings).filter(
    m => m.description || m.quickActions.length > 0 || (m.price && m.price > 0)
  );

  const totalPrice = markedList.reduce((acc, curr) => acc + (curr.price || 0), 0);

  if (markedList.length === 0) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 text-center text-slate-400">
        <ClipboardList size={28} className="mx-auto text-slate-500 mb-2 opacity-60" />
        <p className="text-sm font-medium">Nenhuma avaria marcada no carro ainda.</p>
        <p className="text-xs text-slate-500 mt-1">Toque em qualquer peça no desenho acima ou na lista de estrutura para registrar.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <ClipboardList size={20} className="text-amber-400" />
          <h3 className="text-base font-bold text-white">
            Resumo das Peças Marcadas ({markedList.length})
          </h3>
        </div>
        {totalPrice > 0 && (
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Subtotal estimado</span>
            <span className="text-base font-extrabold text-emerald-400">
              {formatCurrencyBRL(totalPrice)}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {markedList.map((item) => {
          const config = PARTS_CONFIG[item.partKey];
          return (
            <div
              key={item.partKey}
              className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
            >
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-white">
                    {item.partName || config?.name || item.partKey}
                  </span>
                  {config?.isStructural && (
                    <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-300 border border-orange-500/30">
                      Estrutura
                    </span>
                  )}
                  {item.price && item.price > 0 && (
                    <span className="text-xs font-bold text-emerald-400 font-mono">
                      {formatCurrencyBRL(item.price)}
                    </span>
                  )}
                </div>

                {/* Description text */}
                {item.description && (
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                )}

                {/* Action badges */}
                {item.quickActions && item.quickActions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {item.quickActions.map(actionType => {
                      const meta = QUICK_DAMAGE_ACTIONS.find(a => a.type === actionType);
                      return (
                        <span
                          key={actionType}
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${meta?.badgeBg || 'bg-slate-800 text-slate-300'}`}
                        >
                          {meta?.label || actionType}
                        </span>
                      );
                    })}
                  </div>
                )}

                {/* Photos indicator */}
                {item.photos && item.photos.length > 0 && (
                  <div className="flex items-center gap-1.5 text-xs text-sky-400 pt-0.5">
                    <Camera size={13} />
                    <span>{item.photos.length} foto(s) anexada(s)</span>
                  </div>
                )}
              </div>

              {/* Edit / Remove buttons */}
              <div className="flex items-center gap-1.5 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => onEditPart(item.partKey)}
                  className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 active:scale-95 transition-all text-xs flex items-center gap-1"
                  title="Editar avaria"
                >
                  <Edit3 size={15} />
                  <span className="hidden sm:inline">Editar</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemovePart(item.partKey)}
                  className="p-2 rounded-lg bg-slate-800 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 active:scale-95 transition-all text-xs"
                  title="Remover marcação"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
