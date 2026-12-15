import React, { useEffect, useState } from 'react';
import { Check, Copy, Loader2, Send, Store, X } from 'lucide-react';
import { submitBusinessSuggestion } from '../services/userService';
import { UserProfile } from '../types';

interface SuggestBusinessModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
}

export const SuggestBusinessModal: React.FC<SuggestBusinessModalProps> = ({
  isOpen,
  user,
  onClose,
}) => {
  const [tipo, setTipo] = useState<'nuevo' | 'cambio'>('nuevo');
  const [nombreComercio, setNombreComercio] = useState('');
  const [direccion, setDireccion] = useState('');
  const [detalle, setDetalle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [syncedToCloud, setSyncedToCloud] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedMessage = [
    tipo === 'nuevo'
      ? 'Sugerencia de nuevo comercio — El Talar Come'
      : 'Reporte de actualización — El Talar Come',
    `Comercio: ${nombreComercio.trim() || '(sin especificar)'}`,
    direccion.trim() ? `Dirección: ${direccion.trim()}` : null,
    `Detalle: ${detalle.trim() || '(sin detalle)'}`,
    `Enviado por: ${user.nombre} (${user.email} · ${user.telefono})`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (nombreComercio.trim().length < 2 || submitting) return;

    setSubmitting(true);
    try {
      const result = await submitBusinessSuggestion({
        tipo,
        nombreComercio,
        direccion,
        detalle,
        user,
      });
      setSyncedToCloud(result.syncedToCloud);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setSyncedToCloud(false);
    setNombreComercio('');
    setDireccion('');
    setDetalle('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18181B]/45 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="suggest-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg bg-[#FAFAF8] sm:rounded-2xl rounded-t-2xl border border-[#E7E5E0] shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 z-10 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E7E5E0] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8C5A3C] font-medium">
            <Store className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Comunidad El Talar</span>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Cerrar"
            className="p-1.5 rounded-lg text-[#57534E] hover:text-[#18181B] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-6 pb-safe">
          {!submitted ? (
            <>
              <h2
                id="suggest-modal-title"
                className="font-editorial text-2xl text-[#18181B] leading-tight"
              >
                Sugerir comercio o actualización
              </h2>
              <p className="text-sm text-[#57534E] mt-1.5 leading-relaxed">
                ¿Conocés un local gastronómico de El Talar que falta, o cambió algún
                horario o teléfono? Contanos y lo sumamos.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTipo('nuevo')}
                  className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    tipo === 'nuevo'
                      ? 'bg-[#18181B] text-white border-[#18181B]'
                      : 'bg-white text-[#57534E] border-[#E7E5E0] hover:border-[#18181B]'
                  }`}
                >
                  Sumar comercio nuevo
                </button>
                <button
                  type="button"
                  onClick={() => setTipo('cambio')}
                  className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    tipo === 'cambio'
                      ? 'bg-[#18181B] text-white border-[#18181B]'
                      : 'bg-white text-[#57534E] border-[#E7E5E0] hover:border-[#18181B]'
                  }`}
                >
                  Reportar un cambio
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="sug-nombre"
                    className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-1.5"
                  >
                    Nombre del comercio *
                  </label>
                  <input
                    id="sug-nombre"
                    type="text"
                    required
                    disabled={submitting}
                    value={nombreComercio}
                    onChange={(e) => setNombreComercio(e.target.value)}
                    placeholder="Ej. Cafetería Las Sierras"
                    className="w-full bg-white border border-[#E7E5E0] focus:border-[#18181B] rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-[#18181B] placeholder:text-[#A8A29E] outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sug-dir"
                    className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-1.5"
                  >
                    Dirección aproximada
                  </label>
                  <input
                    id="sug-dir"
                    type="text"
                    disabled={submitting}
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    placeholder="Ej. Av. Martín Tissera al 2800"
                    className="w-full bg-white border border-[#E7E5E0] focus:border-[#18181B] rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-[#18181B] placeholder:text-[#A8A29E] outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sug-det"
                    className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-1.5"
                  >
                    Qué ofrece / qué habría que actualizar
                  </label>
                  <textarea
                    id="sug-det"
                    rows={3}
                    disabled={submitting}
                    value={detalle}
                    onChange={(e) => setDetalle(e.target.value)}
                    placeholder="Ej. Nuevo horario de martes a domingos de 18 a 00 hs, o especialidad del lugar..."
                    className="w-full bg-white border border-[#E7E5E0] focus:border-[#18181B] rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-[#18181B] placeholder:text-[#A8A29E] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={nombreComercio.trim().length < 2 || submitting}
                  className="w-full bg-[#18181B] hover:bg-[#27272A] disabled:opacity-40 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" strokeWidth={1.75} />
                      <span>Enviar sugerencia</span>
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="font-editorial text-2xl text-[#18181B] mt-4">
                {syncedToCloud ? 'Sugerencia enviada' : 'Sugerencia registrada'}
              </h3>
              <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                {syncedToCloud
                  ? '¡Gracias! Ya recibimos tu aporte para revisar y actualizar la guía de El Talar de Mendiolaza.'
                  : '¡Gracias por ayudar a mantener actualizada la guía de El Talar! Podés copiar el resumen si deseás reenviarlo.'}
              </p>

              {!syncedToCloud && (
                <pre className="mt-4 text-left text-xs text-[#57534E] bg-white border border-[#E7E5E0] rounded-xl p-4 whitespace-pre-wrap font-sans leading-relaxed">
                  {formattedMessage}
                </pre>
              )}

              <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                {!syncedToCloud && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#18181B] text-[#18181B] hover:bg-[#F5F4F0] text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-700" strokeWidth={2} />
                        <span>Texto copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" strokeWidth={1.75} />
                        <span>Copiar resumen</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#18181B] hover:bg-[#27272A] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Listo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
