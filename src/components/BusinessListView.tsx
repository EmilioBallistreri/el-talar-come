import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, X, SlidersHorizontal, Heart } from 'lucide-react';
import { CATEGORIES, SERVICE_LABELS } from '../data/businesses';
import { Business, MealCategory, ServiceMode } from '../types';
import { BusinessCard } from './BusinessCard';

interface BusinessListViewProps {
  mode: 'categoria' | 'explorar' | 'favoritos';
  activeCategory: MealCategory | null;
  businesses: Business[];
  favorites: string[];
  initialSearch?: string;
  onBackHome: () => void;
  onSelectCategory: (cat: MealCategory | null) => void;
  onToggleFavorite: (id: string) => void;
  onSelectBusiness: (business: Business) => void;
}

export const BusinessListView: React.FC<BusinessListViewProps> = ({
  mode,
  activeCategory,
  businesses,
  favorites,
  initialSearch = '',
  onBackHome,
  onSelectCategory,
  onToggleFavorite,
  onSelectBusiness,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [serviceFilter, setServiceFilter] = useState<ServiceMode | 'todos'>('todos');

  const currentCategoryInfo = activeCategory
    ? CATEGORIES.find((c) => c.id === activeCategory) ?? null
    : null;

  const filteredBusinesses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return businesses.filter((b) => {
      if (mode === 'favoritos' && !favorites.includes(b.id)) {
        return false;
      }

      if (activeCategory && !b.categories.includes(activeCategory)) {
        return false;
      }

      if (serviceFilter !== 'todos' && !b.services.includes(serviceFilter)) {
        return false;
      }

      if (q) {
        const haystack = [
          b.name,
          b.rubro,
          b.address,
          b.description,
          ...b.specialties,
          b.highlight ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [businesses, favorites, mode, activeCategory, serviceFilter, searchQuery]);

  const title =
    mode === 'favoritos'
      ? 'Tus favoritos'
      : currentCategoryInfo
      ? currentCategoryInfo.title
      : 'Explorar El Talar';

  const subtitle =
    mode === 'favoritos'
      ? 'Los comercios que guardaste para volver a consultar rápidamente.'
      : currentCategoryInfo
      ? currentCategoryInfo.description
      : 'Directorio completo de propuestas gastronómicas en El Talar de Mendiolaza.';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-24 md:pb-16">
      {/* Back link */}
      <button
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#78716C] hover:text-[#18181B] transition-colors cursor-pointer mb-5"
      >
        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
        <span>Volver al inicio</span>
      </button>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E7E5E0]">
        <div className="max-w-2xl">
          {currentCategoryInfo && (
            <p className="text-xs uppercase tracking-[0.16em] text-[#8C5A3C] font-medium mb-1.5">
              {currentCategoryInfo.timeHint}
            </p>
          )}
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#18181B] leading-tight">
            {title}
          </h1>
          <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{subtitle}</p>
        </div>

        <p className="text-xs uppercase tracking-[0.14em] text-[#78716C] shrink-0">
          {filteredBusinesses.length}{' '}
          {filteredBusinesses.length === 1 ? 'resultado' : 'resultados'}
        </p>
      </div>

      {/* Category Switcher Tabs (for Categoria & Explorar) */}
      {mode !== 'favoritos' && (
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => onSelectCategory(null)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activeCategory === null
                ? 'bg-[#18181B] text-white'
                : 'bg-white border border-[#E7E5E0] text-[#57534E] hover:border-[#18181B] hover:text-[#18181B]'
            }`}
          >
            Todos
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#18181B] text-white'
                  : 'bg-white border border-[#E7E5E0] text-[#57534E] hover:border-[#18181B] hover:text-[#18181B]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      )}

      {/* Search & Service Filter Bar */}
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2"
            strokeWidth={1.6}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por comercio, plato (pizza, café, sin TACC, empanadas)..."
            className="w-full bg-white border border-[#E7E5E0] focus:border-[#18181B] rounded-lg pl-10 pr-9 py-2.5 text-sm text-[#18181B] placeholder:text-[#A8A29E] outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#18181B] cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="hidden lg:inline-flex items-center gap-1 text-xs text-[#78716C] mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} />
            Modalidad:
          </span>
          {(['todos', 'salon', 'retiro', 'delivery'] as const).map((srv) => (
            <button
              key={srv}
              onClick={() => setServiceFilter(srv)}
              className={`px-3 py-2.5 rounded-lg text-xs whitespace-nowrap transition-colors cursor-pointer ${
                serviceFilter === srv
                  ? 'bg-[#F0EFEA] text-[#18181B] font-medium border border-[#18181B]/20'
                  : 'bg-white border border-[#E7E5E0] text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              {srv === 'todos' ? 'Todas' : SERVICE_LABELS[srv]}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filteredBusinesses.length > 0 ? (
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredBusinesses.map((business) => (
            <BusinessCard
              key={business.id}
              business={business}
              isFavorite={favorites.includes(business.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectBusiness}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 bg-white border border-[#E7E5E0] rounded-xl p-10 text-center max-w-md mx-auto">
          {mode === 'favoritos' ? (
            <>
              <Heart className="w-7 h-7 text-[#A8A29E] mx-auto" strokeWidth={1.5} />
              <h3 className="font-editorial text-xl text-[#18181B] mt-3">
                Todavía no guardaste favoritos
              </h3>
              <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                Tocá el ícono de corazón en cualquier comercio para armar tu lista personal
                de recomendados en El Talar.
              </p>
              <button
                onClick={onBackHome}
                className="mt-5 px-4 py-2.5 rounded-lg bg-[#18181B] text-white text-xs font-medium cursor-pointer"
              >
                Explorar categorías
              </button>
            </>
          ) : (
            <>
              <h3 className="font-editorial text-xl text-[#18181B]">
                No encontramos coincidencias
              </h3>
              <p className="text-sm text-[#57534E] mt-2">
                Probá quitando algún filtro o buscando con otro término.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setServiceFilter('todos');
                }}
                className="mt-5 px-4 py-2.5 rounded-lg border border-[#18181B] text-[#18181B] text-xs font-medium cursor-pointer"
              >
                Restablecer filtros
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
