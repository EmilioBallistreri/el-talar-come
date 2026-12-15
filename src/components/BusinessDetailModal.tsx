import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS, SERVICE_LABELS } from '../data/businesses';
import { Business } from '../types';
import { getBusinessOpenStatus } from '../utils/schedule';
import {
  buildBusinessShareUrl,
  buildGoogleMapsUrl,
  buildWhatsAppUrl,
} from '../utils/storage';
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
  const [addressCopied, setAddressCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState(false);

  useEffect(() => {
    setAddressCopied(false);
    setShareFeedback(false);
  }, [business?.id]);

  useEffect(() => {
    if (!business) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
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
  const openStatus = getBusinessOpenStatus(business);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${business.address}, ${business.zone}`);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleShare = async () => {
    const shareUrl = buildBusinessShareUrl(business.id);
    const shareData = {
      title: `${business.name} — El Talar Come`,
      text: `${business.name} (${business.rubro}) en ${business.address}, El Talar de Mendiolaza.`,
      url: shareUrl,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or unsupported; fall through to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareFeedback(true);
      setTimeout(() => setShareFeedback(false), 2200);
    } catch {
      // Clipboard unavailable
    }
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
        className="w-full sm:max-w-xl bg-[#FAFAF8] sm:rounded-2xl rounded-t-2xl border border-[#E7E5E0] shadow-2xl max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Sticky Top Bar */}
        <div className="shrink-0 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E7E5E0] px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#8C5A3C] font-medium truncate">
            {business.rubro}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              title="Compartir comercio"
              aria-label="Compartir comercio"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E7E5E0] bg-white text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              {shareFeedback ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" strokeWidth={2} />
                  <span className="text-emerald-800">Copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span className="hidden sm:inline">Compartir</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(business.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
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
              <span className="hidden sm:inline">
                {isFavorite ? 'Guardado' : 'Guardar'}
              </span>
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

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Minimalist Brand Logo Header (horizontal on desktop, compact centered on mobile) */}
          <div className="bg-gradient-to-b from-[#F7F6F2] to-[#EFECE5] border-b border-[#E7E5E0] px-5 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-4 sm:gap-5">
            <BusinessLogo
              src={business.logo}
              name={business.name}
              fit={business.logoFit}
              size="lg"
            />

            <div className="min-w-0 flex-1">
              <h2
                id="business-modal-title"
                className="font-editorial text-2xl sm:text-[28px] text-[#18181B] leading-tight"
              >
                {business.name}
              </h2>

              <p className="text-xs text-[#78716C] mt-1">{business.zone}</p>

              <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                {openStatus.state !== 'unknown' && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${
                      openStatus.state === 'open'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-white/90 border-[#E7E5E0] text-[#57534E]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        openStatus.state === 'open' ? 'bg-emerald-600' : 'bg-[#A8A29E]'
                      }`}
                    />
                    <span>
                      {openStatus.label}
                      {openStatus.detail ? ` · ${openStatus.detail}` : ''}
                    </span>
                  </span>
                )}

                {business.highlight && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#8C5A3C] bg-white/90 border border-[#E7E5E0] px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3 h-3" strokeWidth={1.6} />
                    <span>{business.highlight}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-5 sm:space-y-6">
            <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              {business.description}
            </p>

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
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <MapPin
                    className="w-4 h-4 text-[#78716C] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.12em] text-[#78716C]">
                      Dirección
                    </p>
                    <p className="text-sm text-[#18181B] mt-0.5">
                      {business.address} — {business.zone}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  title="Copiar dirección"
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#E7E5E0] hover:border-[#18181B] text-[11px] text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  {addressCopied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-700" strokeWidth={2} />
                      <span className="text-emerald-800">Copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" strokeWidth={1.75} />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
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
          </div>
        </div>

        {/* Sticky Bottom Action Bar (always reachable in 1 tap on mobile & desktop) */}
        <div className="shrink-0 bg-[#FAFAF8]/95 backdrop-blur-sm border-t border-[#E7E5E0] px-5 sm:px-6 py-3.5 pb-safe flex flex-wrap sm:flex-nowrap gap-2">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 bg-[#18181B] hover:bg-[#27272A] text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors"
          >
            <MapPin className="w-4 h-4" strokeWidth={1.75} />
            <span>Google Maps</span>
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

          {business.phone && (
            <a
              href={`tel:${business.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F4F0] border border-[#D6D3CD] text-[#18181B] text-sm font-medium py-3 px-3.5 rounded-lg transition-colors"
              title={`Llamar al ${business.phone}`}
            >
              <Phone className="w-4 h-4" strokeWidth={1.75} />
              <span className={business.whatsapp ? 'hidden sm:inline' : ''}>Llamar</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
