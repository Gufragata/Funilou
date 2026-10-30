import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Eye, Bug, Compass } from 'lucide-react';
import { PartKey } from '../../types/vehicle.types';
import { PartMarking } from './partsConfig';
import { FrontView } from './views/FrontView';
import { RightSideView } from './views/RightSideView';
import { RearView } from './views/RearView';
import { LeftSideView } from './views/LeftSideView';
import { TopView } from './views/TopView';

export type ViewKey = 'front' | 'side_right' | 'rear' | 'side_left' | 'top';

interface CarViewerProps {
  selectedPart: PartKey | null;
  markings: Record<string, PartMarking>;
  onSelectPart: (key: PartKey) => void;
}

const ROTATION_SEQUENCE: ViewKey[] = ['front', 'side_right', 'rear', 'side_left'];

const VIEW_LABELS: Record<ViewKey, string> = {
  front: 'Frente',
  side_right: 'Lateral Direita',
  rear: 'Traseira',
  side_left: 'Lateral Esquerda',
  top: 'Vista Superior',
};

export const CarViewer: React.FC<CarViewerProps> = ({
  selectedPart,
  markings,
  onSelectPart,
}) => {
  const [currentView, setCurrentView] = useState<ViewKey>('front');
  const [debugMode, setDebugMode] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Check ?debug=1 URL parameter on load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('debug') === '1') {
        setDebugMode(true);
      }
    }
  }, []);

  // Rotate Carousel Next / Prev
  const handleRotateRight = () => {
    if (currentView === 'top') {
      setCurrentView('front');
      return;
    }
    const idx = ROTATION_SEQUENCE.indexOf(currentView);
    const nextIdx = (idx + 1) % ROTATION_SEQUENCE.length;
    setCurrentView(ROTATION_SEQUENCE[nextIdx]);
  };

  const handleRotateLeft = () => {
    if (currentView === 'top') {
      setCurrentView('front');
      return;
    }
    const idx = ROTATION_SEQUENCE.indexOf(currentView);
    const prevIdx = (idx - 1 + ROTATION_SEQUENCE.length) % ROTATION_SEQUENCE.length;
    setCurrentView(ROTATION_SEQUENCE[prevIdx]);
  };

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if ('touches' in e) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    } else {
      touchStartX.current = e.clientX;
      touchStartY.current = e.clientY;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    if (touchStartX.current === null) return;
    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const endY = 'changedTouches' in e ? e.changedTouches[0].clientY : e.clientY;
    const diffX = touchStartX.current - endX;
    const diffY = (touchStartY.current || 0) - endY;

    // Minimum swipe threshold (40px) and mostly horizontal
    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        handleRotateRight();
      } else {
        handleRotateLeft();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl relative space-y-4">
      {/* Top Bar: View Name, 360 badge, Top view button & Debug toggle */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
            <Compass size={18} className="animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              {VIEW_LABELS[currentView]}
            </h2>
            <p className="text-[11px] text-slate-400">
              Gire com setas ou arraste para inspecionar
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Top View Toggle Button */}
          <button
            type="button"
            onClick={() => setCurrentView(prev => prev === 'top' ? 'front' : 'top')}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border
              ${currentView === 'top'
                ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/20'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'}
            `}
            title="Vista Superior / Teto"
          >
            <Eye size={15} />
            <span>Vista de Cima</span>
          </button>

          {/* Debug Mode Toggle */}
          <button
            type="button"
            onClick={() => setDebugMode(prev => !prev)}
            className={`
              p-2 rounded-xl text-xs font-medium transition-all border
              ${debugMode
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'}
            `}
            title="Modo Debug (Destacar contornos de peças)"
          >
            <Bug size={15} />
          </button>
        </div>
      </div>

      {/* Main 360 SVG Viewing Canvas */}
      <div
        className="relative min-h-[300px] sm:min-h-[360px] bg-gradient-to-b from-slate-100 to-slate-200 rounded-2xl p-4 sm:p-6 shadow-inner flex items-center justify-center overflow-hidden touch-none select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleTouchStart}
        onMouseUp={handleTouchEnd}
      >
        {/* Subtle automotive blueprint grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Left Rotation Arrow */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleRotateLeft();
          }}
          className="absolute left-2 sm:left-4 z-10 w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-white/90 text-slate-800 hover:bg-white shadow-xl flex items-center justify-center active:scale-90 transition-all border border-slate-300"
          aria-label="Girar para esquerda"
        >
          <ChevronLeft size={26} />
        </button>

        {/* Render current SVG view */}
        <div className="w-full max-w-2xl transition-all duration-300 animate-fadeIn">
          {currentView === 'front' && (
            <FrontView
              selectedPart={selectedPart}
              markings={markings}
              debugMode={debugMode}
              onSelectPart={onSelectPart}
            />
          )}

          {currentView === 'side_right' && (
            <RightSideView
              selectedPart={selectedPart}
              markings={markings}
              debugMode={debugMode}
              onSelectPart={onSelectPart}
            />
          )}

          {currentView === 'rear' && (
            <RearView
              selectedPart={selectedPart}
              markings={markings}
              debugMode={debugMode}
              onSelectPart={onSelectPart}
            />
          )}

          {currentView === 'side_left' && (
            <LeftSideView
              selectedPart={selectedPart}
              markings={markings}
              debugMode={debugMode}
              onSelectPart={onSelectPart}
            />
          )}

          {currentView === 'top' && (
            <TopView
              selectedPart={selectedPart}
              markings={markings}
              debugMode={debugMode}
              onSelectPart={onSelectPart}
            />
          )}
        </div>

        {/* Right Rotation Arrow */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleRotateRight();
          }}
          className="absolute right-2 sm:right-4 z-10 w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-white/90 text-slate-800 hover:bg-white shadow-xl flex items-center justify-center active:scale-90 transition-all border border-slate-300"
          aria-label="Girar para direita"
        >
          <ChevronRight size={26} />
        </button>

        {/* Floating swipe helper */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-sm text-slate-300 px-3 py-1 rounded-full text-[11px] font-medium pointer-events-none flex items-center gap-1.5 shadow-md">
          <RotateCw size={12} className="text-sky-400" />
          <span>Arraste para girar 360° ou toque nas peças</span>
        </div>
      </div>

      {/* Direct View Selector Tabs */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2 pt-1">
        {(['front', 'side_right', 'rear', 'side_left', 'top'] as ViewKey[]).map((vKey) => {
          const isActive = currentView === vKey;
          return (
            <button
              key={vKey}
              type="button"
              onClick={() => setCurrentView(vKey)}
              className={`
                py-2.5 px-1 sm:px-3 rounded-xl text-center text-xs font-bold transition-all border select-none touch-press truncate
                ${isActive
                  ? 'bg-sky-600 text-white border-sky-400 shadow-md shadow-sky-600/30 font-extrabold'
                  : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'}
              `}
            >
              {vKey === 'front' && 'Frente'}
              {vKey === 'side_right' && 'Lat. Direita'}
              {vKey === 'rear' && 'Traseira'}
              {vKey === 'side_left' && 'Lat. Esquerda'}
              {vKey === 'top' && 'Topo'}
            </button>
          );
        })}
      </div>
    </div>
  );
};
