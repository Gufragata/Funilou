import React from 'react';
import { PlusCircle, History } from 'lucide-react';
import { Header } from './Header';
import { ShopConfig } from '../../lib/storage';
import { BRANDING } from '../../config/branding';
import { STRINGS } from '../../config/strings';

interface LayoutProps {
  children: React.ReactNode;
  shop: ShopConfig;
  userName: string;
  activeTab: 'new' | 'history';
  onTabChange: (tab: 'new' | 'history') => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  shop,
  userName,
  activeTab,
  onTabChange,
  onLogout,
}) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 sm:pb-8">
      {/* Workshop Header */}
      <Header
        shop={shop}
        userName={userName}
        activeTab={activeTab}
        onTabChange={onTabChange}
        onLogout={onLogout}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        {children}
      </main>

      {/* Discrete footer showing Funilou as requested */}
      <footer className="mt-auto py-4 text-center border-t border-slate-900 text-xs text-slate-500">
        <p>{BRANDING.APP_DISCRETE_FOOTER} • v{BRANDING.VERSION}</p>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-4 py-2 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => onTabChange('new')}
          className={`
            flex flex-col items-center justify-center gap-1 py-1 px-4 rounded-xl transition-all
            ${activeTab === 'new' ? 'text-sky-400 font-bold' : 'text-slate-400 font-medium'}
          `}
        >
          <PlusCircle size={22} className={activeTab === 'new' ? 'text-sky-400' : 'text-slate-400'} />
          <span className="text-xs">{STRINGS.navigation.newInspection}</span>
        </button>

        <button
          onClick={() => onTabChange('history')}
          className={`
            flex flex-col items-center justify-center gap-1 py-1 px-4 rounded-xl transition-all
            ${activeTab === 'history' ? 'text-sky-400 font-bold' : 'text-slate-400 font-medium'}
          `}
        >
          <History size={22} className={activeTab === 'history' ? 'text-sky-400' : 'text-slate-400'} />
          <span className="text-xs">{STRINGS.navigation.history}</span>
        </button>
      </nav>
    </div>
  );
};
