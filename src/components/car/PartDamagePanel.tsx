import React, { useState, useEffect } from 'react';
import { X, Trash2, Camera, Check } from 'lucide-react';
import { PartKey, DamageActionType } from '../../types/vehicle.types';
import { PARTS_CONFIG, QUICK_DAMAGE_ACTIONS, PartMarking } from './partsConfig';
import { parseCurrencyInput } from '../../lib/formatters';
import { Button } from '../common/Button';

interface PartDamagePanelProps {
  partKey: PartKey | null;
  currentMarking?: PartMarking;
  onSave: (marking: PartMarking) => void;
  onRemove: (partKey: PartKey) => void;
  onClose: () => void;
}

export const PartDamagePanel: React.FC<PartDamagePanelProps> = ({
  partKey,
  currentMarking,
  onSave,
  onRemove,
  onClose,
}) => {
  const [description, setDescription] = useState('');
  const [selectedActions, setSelectedActions] = useState<DamageActionType[]>([]);
  const [priceInput, setPriceInput] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  const partConfig = partKey ? PARTS_CONFIG[partKey] : null;

  useEffect(() => {
    if (currentMarking) {
      setDescription(currentMarking.description || '');
      setSelectedActions(currentMarking.quickActions || []);
      setPriceInput(currentMarking.price ? currentMarking.price.toString() : '');
      setPhotos(currentMarking.photos || []);
    } else {
      setDescription('');
      setSelectedActions([]);
      setPriceInput('');
      setPhotos([]);
    }
  }, [partKey, currentMarking]);

  if (!partKey || !partConfig) return null;

  // Toggle quick action tag & append to description if not already mentioned
  const handleToggleAction = (actionType: DamageActionType, label: string) => {
    const isSelected = selectedActions.includes(actionType);
    if (isSelected) {
      setSelectedActions(prev => prev.filter(a => a !== actionType));
    } else {
      setSelectedActions(prev => [...prev, actionType]);
      // Append label into text area if not yet included
      if (!description.toLowerCase().includes(label.toLowerCase())) {
        setDescription(prev => (prev ? `${prev}, ${label}` : label));
      }
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos(prev => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const numericPrice = parseCurrencyInput(priceInput);
    const marking: PartMarking = {
      partKey,
      partName: partConfig.name,
      description: description.trim(),
      quickActions: selectedActions,
      price: numericPrice > 0 ? numericPrice : undefined,
      photos,
      updatedAt: new Date().toISOString(),
    };
    onSave(marking);
    onClose();
  };

  const handleRemove = () => {
    onRemove(partKey);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop tap to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Panel */}
      <div className="relative w-full md:max-w-xl bg-slate-900 border border-slate-700/80 rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-slate-900/95 sticky top-0 z-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              {partConfig.isStructural ? 'Peça Estrutural' : 'Peça Externa'}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
              {partConfig.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 active:scale-95 transition-all"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Quick Action Buttons */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
              Atalhos Rápidos (toque para adicionar):
            </label>
            <div className="flex flex-wrap gap-2">
              {QUICK_DAMAGE_ACTIONS.map(action => {
                const isActive = selectedActions.includes(action.type);
                return (
                  <button
                    key={action.type}
                    type="button"
                    onClick={() => handleToggleAction(action.type, action.label)}
                    className={`
                      px-3.5 py-2 rounded-xl text-sm font-semibold transition-all select-none touch-press border
                      ${isActive
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20 font-bold scale-102'
                        : 'bg-slate-800/90 text-slate-200 border-slate-700 hover:bg-slate-750 hover:border-slate-600'}
                    `}
                  >
                    {action.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large Text Area: "O que aconteceu / o que precisa ser feito" */}
          <div>
            <label className="text-sm font-bold text-slate-200 block mb-1.5">
              O que aconteceu / o que precisa ser feito:
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Amassado próximo ao vinco e risco profundo na pintura. Necessário funilaria e repintura completa..."
              className="w-full bg-slate-950 border border-slate-700/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 rounded-xl p-3.5 text-base text-slate-100 placeholder:text-slate-500 transition-colors"
            />
          </div>

          {/* Price (optional) & Photo upload (optional) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-slate-300 block mb-1.5">
                Valor estimado R$ (opcional):
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-base">
                  R$
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  className="w-full min-h-[48px] bg-slate-950 border border-slate-700/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 rounded-xl pl-11 pr-4 text-base text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-300 block mb-1.5">
                Foto da avaria (opcional):
              </label>
              <label className="flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium border border-slate-700 cursor-pointer transition-colors">
                <Camera size={18} className="text-sky-400" />
                <span>Anexar Foto</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Photo Previews */}
          {photos.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400">
                Fotos anexadas ({photos.length}):
              </span>
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {photos.map((src, idx) => (
                  <div key={idx} className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-700 flex-shrink-0 group">
                    <img src={src} alt="Foto avaria" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(idx)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-rose-600 text-white shadow-md hover:bg-rose-700"
                      title="Remover foto"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-900 flex items-center justify-between gap-3">
          {currentMarking ? (
            <Button
              type="button"
              variant="danger"
              size="md"
              icon={<Trash2 size={18} />}
              onClick={handleRemove}
            >
              Remover
            </Button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              variant="primary"
              size="lg"
              icon={<Check size={18} />}
              onClick={handleSave}
            >
              Salvar Marcação
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
