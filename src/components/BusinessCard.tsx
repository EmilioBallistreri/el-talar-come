import React from 'react';
import { Clock, Heart, MapPin, ArrowUpRight } from 'lucide-react';
import { Business } from '../types';
import { SERVICE_LABELS } from '../data/businesses';
import { BusinessLogo } from './BusinessLogo';

interface BusinessCardProps {
  business: Business;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (business: Business) => void;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  isFavorite,
  onToggleFavorite,
  onSelect,
}) => {
  return (
    <article
      onClick={() => onSelect(business)}
      className="group bg-white border border-[#E7E5E0] hover:border-[#18181B] rounded-xl overflow-hidden transition-all duration-200 hover:shadow-[0_8px_28px_rgba(24,24,27,0.06)] cursor-pointer flex flex-col justify-between"
    >
      {/* Top Minimalist Brand Logo Showcase */}
      <div className="relative h-44 w-full bg-gradient-to-b from-[#F7F6F2] to-[#EFECE5] border-b border-[#EAE7DF] flex items-center justify-center p-6">
        <BusinessLogo
          src={business.logo}
          name={business.name}
          fit={business.logoFit}
          size="xl"
          className="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />

        {/* Floating Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(business.id);
          }}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          className={`absolute top-3 right-3 p-2 rounded-full border transition-colors cursor-pointer ${
            isFavorite
              ? 'bg-white border-[#8C5A3C]/25 text-[#8C5A3C] shadow-sm'
              : 'bg-white/85 border-[#E7E5E0] text-[#78716C] hover:bg-white hover:text-[#18181B]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.75}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#8C5A3C] font-medium block">
            {business.rubro}
          </span>

          <h3 className="font-editorial text-xl sm:text-[22px] text-[#18181B] mt-1 leading-snug">
            {business.name}
          </h3>

          <p className="text-sm text-[#57534E] mt-2 leading-relaxed line-clamp-2">
            {business.description}
          </p>

          {/* Specialties */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {business.specialties.slice(0, 3).map((item) => (
              <span
                key={item}
                className="text-[11px] text-[#57534E] bg-[#F5F4F0] px-2.5 py-1 rounded-md"
              >
                {item}
              </span>
            ))}
            {business.specialties.length > 3 && (
              <span className="text-[11px] text-[#78716C] px-1.5 py-1">
                +{business.specialties.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-5 pt-4 border-t border-[#F0EFEA] space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <MapPin className="w-3.5 h-3.5 text-[#78716C] shrink-0" strokeWidth={1.6} />
            <span className="truncate">{business.address}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <Clock className="w-3.5 h-3.5 text-[#78716C] shrink-0" strokeWidth={1.6} />
            <span className="truncate">{business.hours}</span>
          </div>

          <div className="pt-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {business.services.map((srv) => (
                <span
                  key={srv}
                  className="text-[10px] uppercase tracking-[0.08em] text-[#78716C] border border-[#E7E5E0] px-2 py-0.5 rounded"
                >
                  {SERVICE_LABELS[srv]}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#18181B] shrink-0">
              <span>Ver ficha</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
