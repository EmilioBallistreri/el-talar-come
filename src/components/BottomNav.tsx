import React from 'react';
import { Compass, Heart, Home, User } from 'lucide-react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  favoritesCount: number;
  onNavigate: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  favoritesCount,
  onNavigate,
}) => {
  const items: { id: AppView; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'inicio', label: 'Inicio', icon: <Home className="w-5 h-5" strokeWidth={1.6} /> },
    { id: 'explorar', label: 'Explorar', icon: <Compass className="w-5 h-5" strokeWidth={1.6} /> },
    {
      id: 'favoritos',
      label: 'Favoritos',
      icon: <Heart className="w-5 h-5" strokeWidth={1.6} />,
      badge: favoritesCount > 0 ? favoritesCount : undefined,
    },
    { id: 'perfil', label: 'Perfil', icon: <User className="w-5 h-5" strokeWidth={1.6} /> },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/85 backdrop-blur-xl border-t border-[#E2DDD3]/80 pb-safe"
      aria-label="Navegación móvil"
    >
      <div className="grid grid-cols-4 h-14 max-w-md mx-auto">
        {items.map((item) => {
          const isActive =
            currentView === item.id ||
            (currentView === 'categoria' && item.id === 'inicio');

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] transition-colors cursor-pointer ${
                isActive ? 'text-[#18181B] font-medium' : 'text-[#78716C]'
              }`}
            >
              <div className="relative">
                {item.icon}
                {item.badge !== undefined && (
                  <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#18181B] text-white text-[10px] flex items-center justify-center leading-none">
                    {item.badge}
                  </span>
                )}
              </div>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
