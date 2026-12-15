import React from 'react';
import { Clock, Heart, MapPin, ArrowUpRight } from 'lucide-react';
import { Business } from '../types';
import { SERVICE_LABELS } from '../data/businesses';
import { getBusinessOpenStatus } from '../utils/schedule';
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
  const openStatus = getBusinessOpenStatus(business);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(business);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(business)}
      onKeyDown={handleKeyDown}
      aria-label={`Ver ficha de ${business.name}`}
      className="group bg-white/85 backdrop-blur-md border border-[#E2DDD3] hover:border-[#18181B] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 rounded-xl overflow-hidden transition-all duration-200 hover:shadow-[0_12px_32px_rgba(24,24,27,0.08)] cursor-pointer flex flex-col justify-between"
    >
      {/* Top Minimalist Brand Logo Showcase (compact on mobile, generous on desktop) */}
      <div className="relative h-32 sm:h-44 w-full bg-gradient-to-b from-[#F7F6F2] to-[#EFECE5] border-b border-[#EAE7DF] flex items-center justify-center p-4 sm:p-6">
        <BusinessLogo
          src={business.logo}
          name={business.name}
          fit={business.logoFit}
          size="card"
          className="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />

        {/* Real-time Open / Closed Status Pill */}
        {openStatus.state !== 'unknown' && (
          <div
            className={`absolute top-2.5 left-2.5 sm:top-3 sm:left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border backdrop-blur-sm ${
              openStatus.state === 'open'
                ? 'bg-white/95 border-emerald-200 text-emerald-800'
                : 'bg-white/85 border-[#E7E5E0] text-[#78716C]'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                openStatus.state === 'open' ? 'bg-emerald-600' : 'bg-[#A8A29E]'
              }`}
            />
            <span>{openStatus.state === 'open' ? 'Abierto' : 'Cerrado'}</span>
          </div>
        )}

        {/* Floating Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(business.id);
          }}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 p-2 rounded-full border transition-colors cursor-pointer ${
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
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#8C5A3C] font-medium block">
            {business.rubro}
          </span>

          <h3 className="font-editorial text-xl sm:text-[22px] text-[#18181B] mt-1 leading-snug">
            {business.name}
          </h3>

          <p className="text-sm text-[#57534E] mt-1.5 sm:mt-2 leading-relaxed line-clamp-2">
            {business.description}
          </p>

          {/* Specialties */}
          <div className="mt-3 sm:mt-3.5 flex flex-wrap gap-1.5">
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
        <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-[#F0EFEA] space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <MapPin className="w-3.5 h-3.5 text-[#78716C] shrink-0" strokeWidth={1.6} />
            <span className="truncate">{business.address}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <Clock className="w-3.5 h-3.5 text-[#78716C] shrink-0" strokeWidth={1.6} />
            <span className="truncate">
              {openStatus.detail ? openStatus.detail : business.hours}
            </span>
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
