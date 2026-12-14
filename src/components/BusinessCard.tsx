import React, { useState } from 'react';
import { Clock, Heart, MapPin, ArrowUpRight, Images } from 'lucide-react';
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
  const [imgError, setImgError] = useState(false);
  const coverImage = !imgError && business.images.length > 0 ? business.images[0] : null;

  return (
    <article
      onClick={() => onSelect(business)}
      className="group bg-white border border-[#E7E5E0] hover:border-[#18181B] rounded-xl overflow-hidden transition-all duration-200 hover:shadow-[0_8px_28px_rgba(24,24,27,0.06)] cursor-pointer flex flex-col justify-between"
    >
      {/* Top Venue Photo + Overlapping Logo Badge */}
      <div className="relative">
        <div className="relative aspect-[16/10] w-full bg-[#F3F1EC] overflow-hidden border-b border-[#F0EFEA]">
          {coverImage ? (
            <img
              src={coverImage}
              alt={`Fotografía de ${business.name}`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#F5F4F0] to-[#EAE6DD] flex flex-col items-center justify-center p-5 text-center">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#78716C]">
                {business.rubro}
              </span>
              <span className="mt-1 text-xs text-[#A8A29E]">
                El Talar de Mendiolaza
              </span>
            </div>
          )}

          {/* Photo count badge (bottom-right so it never touches the logo) */}
          {coverImage && business.images.length > 1 && (
            <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#18181B]/70 backdrop-blur-sm text-white text-[11px] font-medium">
              <Images className="w-3 h-3" strokeWidth={1.75} />
              <span>{business.images.length}</span>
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
            className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-white/95 text-[#8C5A3C] shadow-sm'
                : 'bg-white/85 text-[#57534E] hover:bg-white hover:text-[#18181B]'
            }`}
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.75}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Crisp Brand Logo Badge overlapping bottom-left */}
        <div className="absolute -bottom-6 left-5 z-10">
          <BusinessLogo
            src={business.logo}
            name={business.name}
            fit={business.logoFit}
            size="md"
            className="ring-2 ring-white shadow-md"
          />
        </div>
      </div>

      {/* Card Content */}
      <div className="px-5 pb-5 pt-9 sm:px-6 sm:pb-6 sm:pt-9 flex-1 flex flex-col justify-between">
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
