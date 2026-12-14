import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS, SERVICE_LABELS } from '../data/businesses';
import { Business } from '../types';
import { buildGoogleMapsUrl, buildWhatsAppUrl } from '../utils/storage';
import { BusinessLogo } from './BusinessLogo';

interface BusinessDetailModalProps {
  business: Business | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
}

export const BusinessDetailModal: React.FC<BusinessDetailModalProps> = ({
  business,
  isFavorite,
  onClose,
  onToggleFavorite,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [business?.id]);

  useEffect(() => {
    if (!business) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (business.images.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveImageIndex((i) => (i + 1) % business.images.length);
        }
        if (e.key === 'ArrowLeft') {
          setActiveImageIndex(
            (i) => (i - 1 + business.images.length) % business.images.length
          );
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [business, onClose]);

  if (!business) return null;

  const mapsUrl = buildGoogleMapsUrl(business.mapsQuery);
  const hasImages = business.images.length > 0;
  const currentImage = hasImages
    ? business.images[activeImageIndex] ?? business.images[0]
    : null;

  const handlePrev = () => {
    setActiveImageIndex(
      (i) => (i - 1 + business.images.length) % business.images.length
    );
  };

  const handleNext = () => {
    setActiveImageIndex((i) => (i + 1) % business.images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18181B]/45 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="business-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl bg-[#FAFAF8] sm:rounded-2xl rounded-t-2xl border border-[#E7E5E0] shadow-2xl max-h-[92vh] overflow-y-auto"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E7E5E0] px-6 py-4 flex items-center justify-between gap-4">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#8C5A3C] font-medium truncate">
            {business.rubro}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(business.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-[#8C5A3C]/30 bg-[#F5EFEA] text-[#8C5A3C]'
                  : 'border-[#E7E5E0] bg-white text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              <Heart
                className="w-3.5 h-3.5"
                strokeWidth={1.75}
                fill={isFavorite ? 'currentColor' : 'none'}
              />
              <span>{isFavorite ? 'Guardado' : 'Guardar'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha"
              className="p-1.5 rounded-lg text-[#57534E] hover:text-[#18181B] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Photo Gallery */}
        {currentImage ? (
          <div className="bg-[#EFECE6] border-b border-[#E7E5E0]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={currentImage}
                alt={`Foto ${activeImageIndex + 1} de ${business.name}`}
                className="w-full h-full object-cover"
              />

              {business.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#18181B] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Foto siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#18181B] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#18181B]/75 backdrop-blur-sm text-white text-[11px] font-medium">
                    {activeImageIndex + 1} / {business.images.length}
                  </span>
                </>
              )}
            </div>

            {business.images.length > 1 && (
              <div className="px-6 py-3 bg-[#FAFAF8] flex items-center gap-2 overflow-x-auto">
                {business.images.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`Ver foto ${idx + 1}`}
                    className={`relative w-16 h-11 rounded-md overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      idx === activeImageIndex
                        ? 'border-[#18181B] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="px-6 py-5 bg-[#F5F4F0] border-b border-[#E7E5E0] flex items-center justify-between gap-4">
            <p className="text-xs text-[#57534E]">
              Podés consultar las fotos actualizadas del local directamente en Google Maps.
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-xs font-medium text-[#18181B] underline underline-offset-4"
            >
              Ver fotos
            </a>
          </div>
        )}

        {/* Body */}
        <div className="p-6 space-y-6">
          <div>
            <div className="flex items-center gap-4">
              <BusinessLogo
                src={business.logo}
                name={business.name}
                fit={business.logoFit}
                size="lg"
              />
              <div className="min-w-0">
                <h2
                  id="business-modal-title"
                  className="font-editorial text-2xl sm:text-3xl text-[#18181B] leading-tight"
                >
                  {business.name}
                </h2>
                <p className="text-xs text-[#78716C] mt-1">{business.zone}</p>
              </div>
            </div>

            {business.highlight && (
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#8C5A3C] bg-[#F5EFEA] px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{business.highlight}</span>
              </div>
            )}

            <p className="mt-4 text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              {business.description}
            </p>
          </div>

          {/* Qué ofrece */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#78716C] font-medium mb-2.5">
              Qué ofrece
            </h3>
            <div className="flex flex-wrap gap-2">
              {business.specialties.map((item) => (
                <span
                  key={item}
                  className="text-xs text-[#18181B] bg-white border border-[#E7E5E0] px-3 py-1.5 rounded-lg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Información práctica */}
          <div className="bg-white border border-[#E7E5E0] rounded-xl p-4 sm:p-5 space-y-3.5">
            <div className="flex items-start gap-3">
              <MapPin
                className="w-4 h-4 text-[#78716C] shrink-0 mt-0.5"
                strokeWidth={1.6}
              />
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#78716C]">
                  Dirección
                </p>
                <p className="text-sm text-[#18181B] mt-0.5">
                  {business.address} — {business.zone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#F0EFEA]">
              <Clock
                className="w-4 h-4 text-[#78716C] shrink-0 mt-0.5"
                strokeWidth={1.6}
              />
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#78716C]">
                  Horarios habituales
                </p>
                <p className="text-sm text-[#18181B] mt-0.5 leading-relaxed">
                  {business.hours}
                </p>
              </div>
            </div>

            {business.phone && (
              <div className="flex items-start gap-3 pt-3 border-t border-[#F0EFEA]">
                <Phone
                  className="w-4 h-4 text-[#78716C] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#78716C]">
                    Teléfono
                  </p>
                  <p className="text-sm text-[#18181B] mt-0.5">{business.phone}</p>
                </div>
              </div>
            )}
          </div>

          {/* Categorías y Modalidades */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#78716C] font-medium mb-2">
                Categorías
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {business.categories.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs px-2.5 py-1 rounded-md bg-[#F0EFEA] text-[#18181B]"
                  >
                    {CATEGORY_LABELS[cat]}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#78716C] font-medium mb-2">
                Modalidad
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {business.services.map((srv) => (
                  <span
                    key={srv}
                    className="text-xs px-2.5 py-1 rounded-md bg-white border border-[#E7E5E0] text-[#57534E]"
                  >
                    {SERVICE_LABELS[srv]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5 pb-safe">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#18181B] hover:bg-[#27272A] text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors"
            >
              <MapPin className="w-4 h-4" strokeWidth={1.75} />
              <span>Abrir en Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" strokeWidth={1.75} />
            </a>

            {business.whatsapp && (
              <a
                href={buildWhatsAppUrl(business.whatsapp, business.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F4F0] border border-[#18181B] text-[#18181B] text-sm font-medium py-3 px-4 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                <span>WhatsApp</span>
              </a>
            )}

            {business.phone && !business.whatsapp && (
              <a
                href={`tel:${business.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F4F0] border border-[#18181B] text-[#18181B] text-sm font-medium py-3 px-4 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={1.75} />
                <span>Llamar</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
