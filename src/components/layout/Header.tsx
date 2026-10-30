import { Wrench, LogOut, PlusCircle, History } from 'lucide-react';
import { STRINGS } from '../../config/strings';
import { ShopConfig } from '../../lib/storage';

interface HeaderProps {
  shop: ShopConfig;
  userName: string;
  activeTab: 'new' | 'history';
  onTabChange: (tab: 'new' | 'history') => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  shop,
  userName,
  activeTab,
  onTabChange,
  onLogout,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 px-3 sm:px-6 py-3 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Shop identity */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20 flex-shrink-0">
            <Wrench size={22} className="text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-white truncate leading-tight">
              {shop.name}
            </h1>
            <p className="text-xs text-slate-400 truncate">
              {userName} • <span className="text-sky-400">{shop.phone}</span>
            </p>
          </div>
        </div>

        {/* Navigation & Logout */}
        <div className="flex items-center gap-2">
          {/* Tabs for desktop/tablet */}
          <nav className="hidden sm:flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => onTabChange('new')}
              className={`
                flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all
                ${activeTab === 'new' 
                  ? 'bg-sky-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white'}
              `}
            >
              <PlusCircle size={16} />
              {STRINGS.navigation.newInspection}
            </button>
            <button
              onClick={() => onTabChange('history')}
              className={`
                flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all
                ${activeTab === 'history' 
                  ? 'bg-sky-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white'}
              `}
            >
              <History size={16} />
              {STRINGS.navigation.history}
            </button>
          </nav>

          {/* Logout */}
          <button
            onClick={onLogout}
            title={STRINGS.auth.logoutButton}
            className="p-2 sm:px-3 sm:py-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 rounded-xl transition-colors flex items-center gap-1.5 text-xs sm:text-sm font-medium"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </div>
    </header>
  );
};
