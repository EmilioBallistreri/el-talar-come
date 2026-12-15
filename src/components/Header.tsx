import React from 'react';
import { Download, Heart, Compass, Home, Search, User } from 'lucide-react';
import { AppView, UserProfile } from '../types';

interface HeaderProps {
  user: UserProfile;
  currentView: AppView;
  favoritesCount: number;
  canInstall: boolean;
  onInstall: () => void;
  onNavigate: (view: AppView) => void;
  onQuickSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  currentView,
  favoritesCount,
  canInstall,
  onInstall,
  onNavigate,
  onQuickSearch,
}) => {
  const firstName = user.nombre.split(' ')[0];

  const navItems: { id: AppView; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'inicio', label: 'Inicio', icon: <Home className="w-4 h-4" strokeWidth={1.6} /> },
    { id: 'explorar', label: 'Explorar todo', icon: <Compass className="w-4 h-4" strokeWidth={1.6} /> },
    {
      id: 'favoritos',
      label: 'Favoritos',
      icon: <Heart className="w-4 h-4" strokeWidth={1.6} />,
      badge: favoritesCount > 0 ? favoritesCount : undefined,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#F5F1E9]/75 backdrop-blur-xl border-b border-[#E2DDD3]/80 pt-safe">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={() => onNavigate('inicio')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-md bg-[#18181B] text-[#FAFAF8] flex items-center justify-center font-editorial text-sm tracking-tight shrink-0">
            ET
          </div>
          <div>
            <span className="font-editorial text-lg sm:text-xl text-[#18181B] leading-none block">
              El Talar Come
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#78716C] block mt-0.5">
              El Talar · Mendiolaza
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
          {navItems.map((item) => {
            const isActive =
              currentView === item.id ||
              (currentView === 'categoria' && item.id === 'inicio');
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#18181B] text-[#FAFAF8] font-medium'
                    : 'text-[#57534E] hover:text-[#18181B] hover:bg-[#F0EFEA]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full leading-none ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#E7E5E0] text-[#18181B]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onQuickSearch}
            title="Buscar comercios o platos"
            aria-label="Buscar comercios o platos"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-[#E7E5E0] bg-white hover:border-[#A8A29E] text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Buscar</span>
          </button>

          {canInstall && (
            <button
              type="button"
              onClick={onInstall}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-[#D6D3CD] bg-white hover:bg-[#F5F4F0] text-[#18181B] transition-colors cursor-pointer"
              title="Instalar aplicación en este dispositivo"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Instalar</span>
            </button>
          )}

          <button
            onClick={() => onNavigate('perfil')}
            className={`hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors cursor-pointer ${
              currentView === 'perfil'
                ? 'border-[#18181B] bg-[#18181B] text-white'
                : 'border-[#E7E5E0] bg-white text-[#18181B] hover:border-[#A8A29E]'
            }`}
          >
            <User className="w-4 h-4" strokeWidth={1.6} />
            <span className="max-w-[120px] truncate">{firstName}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
