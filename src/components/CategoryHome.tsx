import React from 'react';
import {
  ArrowUpRight,
  Coffee,
  Utensils,
  Croissant,
  Moon,
  IceCreamCone,
  Search,
  MapPin,
  PlusCircle,
} from 'lucide-react';
import { CATEGORIES } from '../data/businesses';
import { Business, MealCategory, UserProfile } from '../types';
import { getSuggestedCategoryByTime } from '../utils/storage';

interface CategoryHomeProps {
  user: UserProfile;
  businesses: Business[];
  onSelectCategory: (category: MealCategory) => void;
  onOpenExplore: (autoFocusSearch?: boolean) => void;
  onOpenSuggest: () => void;
}

const CATEGORY_ICONS: Record<MealCategory, React.ReactNode> = {
  desayunos: <Coffee className="w-5 h-5" strokeWidth={1.5} />,
  almuerzos: <Utensils className="w-5 h-5" strokeWidth={1.5} />,
  meriendas: <Croissant className="w-5 h-5" strokeWidth={1.5} />,
  cenas: <Moon className="w-5 h-5" strokeWidth={1.5} />,
  postres: <IceCreamCone className="w-5 h-5" strokeWidth={1.5} />,
};

export const CategoryHome: React.FC<CategoryHomeProps> = ({
  user,
  businesses,
  onSelectCategory,
  onOpenExplore,
  onOpenSuggest,
}) => {
  const firstName = user.nombre.split(' ')[0];
  const suggestion = getSuggestedCategoryByTime();

  const countByCategory = (cat: MealCategory) =>
    businesses.filter((b) => b.categories.includes(cat)).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 md:pb-16">
      {/* Formal Minimalist Welcome Section */}
      <section className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[#8C5A3C] font-medium">
          {suggestion.greeting}, {firstName}
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl text-[#18181B] mt-2.5 leading-[1.12] tracking-tight">
          ¿Qué te gustaría comer hoy en El Talar?
        </h1>
        <p className="mt-3.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
          Elegí una categoría para explorar los comercios gastronómicos y heladerías
          de El Talar de Mendiolaza con horarios, oferta y ubicación.
        </p>

        {/* Quick Search Trigger (auto-focuses input on Explorar!) */}
        <button
          onClick={() => onOpenExplore(true)}
          className="mt-6 w-full sm:max-w-md flex items-center gap-3 bg-white/85 backdrop-blur-md border border-[#E2DDD3] hover:border-[#A8A29E] rounded-lg px-4 py-3 text-sm text-[#78716C] shadow-[0_2px_12px_rgba(24,24,27,0.03)] transition-colors cursor-pointer text-left"
        >
          <Search className="w-4 h-4 text-[#78716C] shrink-0" strokeWidth={1.6} />
          <span>Buscar pizzas, empanadas, café, parrilla, helados...</span>
        </button>
      </section>

      {/* Main 5 Categories Grid */}
      <section className="mt-10 sm:mt-12" aria-label="Categorías de comidas">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-xs uppercase tracking-[0.18em] text-[#78716C] font-medium">
            Categorías
          </h2>
          <span className="text-xs text-[#78716C]">
            {businesses.length} lugares en El Talar
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {CATEGORIES.map((category) => {
            const count = countByCategory(category.id);
            const isSuggested = suggestion.category === category.id;
            const isPostres = category.id === 'postres';

            return (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className={`group relative text-left bg-white/82 backdrop-blur-md border border-[#E2DDD3] hover:border-[#18181B] hover:bg-white/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 rounded-xl p-6 sm:p-7 transition-all duration-200 hover:shadow-[0_12px_34px_rgba(24,24,27,0.07)] cursor-pointer flex flex-col justify-between ${
                  isPostres ? 'sm:col-span-2 min-h-[168px]' : 'min-h-[196px]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F5F4F0] group-hover:bg-[#18181B] text-[#18181B] group-hover:text-[#FAFAF8] flex items-center justify-center transition-colors">
                      {CATEGORY_ICONS[category.id]}
                    </div>

                    <div className="flex items-center gap-2">
                      {isSuggested && (
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F5EFEA] text-[#8C5A3C]">
                          Sugerido ahora
                        </span>
                      )}
                      {isPostres && (
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F5F4F0] text-[#57534E]">
                          Heladerías & Pastelería
                        </span>
                      )}
                      <ArrowUpRight
                        className="w-4 h-4 text-[#A8A29E] group-hover:text-[#18181B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-[28px] text-[#18181B] mt-5 leading-tight">
                    {category.title}
                  </h3>
                  <p
                    className={`text-sm text-[#57534E] mt-1.5 leading-relaxed ${
                      isPostres ? 'max-w-2xl' : ''
                    }`}
                  >
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F0EFEA] flex items-center justify-between text-xs text-[#78716C]">
                  <span className="font-medium text-[#18181B]">
                    {count} {count === 1 ? 'opción' : 'opciones'}
                  </span>
                  <span>{category.timeHint}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Editorial Footer Banner */}
      <section className="mt-10 sm:mt-12 rounded-xl border border-[#E2DDD3] bg-white/82 backdrop-blur-md p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-[#F5F4F0] text-[#18181B] flex items-center justify-center shrink-0 mt-0.5">
            <MapPin className="w-4 h-4" strokeWidth={1.6} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-[#18181B]">
              Corredor Gastronómico Av. Martín Tissera
            </h3>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1 leading-relaxed max-w-xl">
              Todos los locales incluidos pertenecen a El Talar de Mendiolaza y su acceso
              inmediato, con sus especialidades, horarios y enlace directo a Google Maps.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
          <button
            onClick={onOpenSuggest}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E7E5E0] text-[#57534E] hover:border-[#18181B] hover:text-[#18181B] text-xs font-medium transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Sugerir comercio</span>
          </button>

          <button
            onClick={() => onOpenExplore(false)}
            className="px-4 py-2.5 rounded-lg border border-[#18181B] text-[#18181B] hover:bg-[#18181B] hover:text-white text-xs font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer"
          >
            Ver directorio completo
          </button>
        </div>
      </section>
    </div>
  );
};
