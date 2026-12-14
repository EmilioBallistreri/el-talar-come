import React from 'react';
import { Clock, Heart, MapPin, ArrowUpRight } from 'lucide-react';
import { Business } from '../types';
import { SERVICE_LABELS } from '../data/businesses';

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
      className="group bg-white border border-[#E7E5E0] hover:border-[#18181B] rounded-xl p-5 sm:p-6 transition-all duration-200 hover:shadow-[0_8px_28px_rgba(24,24,27,0.05)] cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Top Row: Rubro & Favorite */}
        <div className="flex items-start justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#8C5A3C] font-medium">
            {business.rubro}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(business.id);
            }}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            className={`p-1.5 -mr-1.5 -mt-1.5 rounded-full transition-colors cursor-pointer ${
              isFavorite
                ? 'text-[#8C5A3C] bg-[#F5EFEA]'
                : 'text-[#A8A29E] hover:text-[#18181B] hover:bg-[#F5F4F0]'
            }`}
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.75}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Name */}
        <h3 className="font-editorial text-xl sm:text-[22px] text-[#18181B] mt-2 leading-snug group-hover:text-[#18181B]">
          {business.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#57534E] mt-2 leading-relaxed line-clamp-3">
          {business.description}
        </p>

        {/* Specialties */}
        <div className="mt-4 flex flex-wrap gap-1.5">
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
    </article>
  );
};
