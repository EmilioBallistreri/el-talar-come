import React, { useState } from 'react';
import {
  Check,
  Download,
  Loader2,
  LogOut,
  Mail,
  Phone,
  PlusCircle,
  Smartphone,
  User,
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  user: UserProfile;
  canInstall: boolean;
  onInstall: () => void;
  onUpdateProfile: (
    profile: UserProfile
  ) => Promise<{ syncedToCloud: boolean; error?: string }>;
  onOpenSuggest: () => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  canInstall,
  onInstall,
  onUpdateProfile,
  onOpenSuggest,
  onLogout,
}) => {
  const [nombre, setNombre] = useState(user.nombre);
  const [telefono, setTelefono] = useState(user.telefono);
  const [email, setEmail] = useState(user.email);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    if (nombre.trim().length < 2) {
      setError('Ingresá tu nombre completo.');
      return;
    }
    if (telefono.replace(/\D/g, '').length < 8) {
      setError('Ingresá un número de teléfono válido.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresá un correo electrónico válido.');
      return;
    }

    setError(null);
    setSaving(true);
    try {
      const result = await onUpdateProfile({
        ...user,
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        email: email.trim().toLowerCase(),
      });
      if (result.error) {
        setError(result.error);
        return;
      }
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2600);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24 md:pb-16">
      <p className="text-xs uppercase tracking-[0.18em] text-[#8C5A3C] font-medium">
        Tu cuenta
      </p>
      <h1 className="font-editorial text-3xl sm:text-4xl text-[#18181B] mt-2">
        Perfil personal
      </h1>
      <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
        Tu sesión permanece iniciada de forma predeterminada en este dispositivo.
        Podés actualizar tus datos cuando lo necesites.
      </p>

      {/* Profile Form */}
      <form
        onSubmit={handleSave}
        className="mt-8 bg-white/85 backdrop-blur-md border border-[#E2DDD3] rounded-xl p-6 space-y-5 shadow-[0_4px_20px_rgba(24,24,27,0.03)]"
      >
        <div>
          <label
            htmlFor="prof-nombre"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2"
          >
            <User className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Nombre y apellido</span>
          </label>
          <input
            id="prof-nombre"
            type="text"
            disabled={saving}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#18181B] rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#18181B] outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="prof-telefono"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2"
          >
            <Phone className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Número de teléfono</span>
          </label>
          <input
            id="prof-telefono"
            type="tel"
            disabled={saving}
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#18181B] rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#18181B] outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="prof-email"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2"
          >
            <Mail className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Correo electrónico</span>
          </label>
          <input
            id="prof-email"
            type="email"
            disabled={saving}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#18181B] rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#18181B] outline-none transition-colors"
          />
        </div>

        {error && <p className="text-xs text-red-700">{error}</p>}

        <div className="pt-2 flex items-center justify-between gap-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#18181B] hover:bg-[#27272A] disabled:opacity-70 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />}
            <span>{saving ? 'Guardando...' : 'Guardar cambios'}</span>
          </button>

          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-800 font-medium">
              <Check className="w-4 h-4" strokeWidth={2} />
              Datos actualizados
            </span>
          )}
        </div>
      </form>

      {/* Suggest Business Card */}
      <div className="mt-6 bg-white/85 backdrop-blur-md border border-[#E2DDD3] rounded-xl p-6 shadow-[0_4px_20px_rgba(24,24,27,0.03)]">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-[#F5F4F0] text-[#18181B] flex items-center justify-center shrink-0">
            <PlusCircle className="w-4 h-4" strokeWidth={1.6} />
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-medium text-[#18181B]">
              Sugerir un comercio o reportar un cambio
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1 leading-relaxed">
              ¿Falta algún local de comida en El Talar o cambió un horario o teléfono?
              Enviá tu sugerencia para mantener la guía siempre actualizada.
            </p>
            <button
              type="button"
              onClick={onOpenSuggest}
              className="mt-3.5 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#18181B] text-[#18181B] hover:bg-[#18181B] hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <span>Enviar sugerencia</span>
            </button>
          </div>
        </div>
      </div>

      {/* Install PWA Info */}
      <div className="mt-6 bg-white/85 backdrop-blur-md border border-[#E2DDD3] rounded-xl p-6 shadow-[0_4px_20px_rgba(24,24,27,0.03)]">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-[#F5F4F0] text-[#18181B] flex items-center justify-center shrink-0">
            <Smartphone className="w-4 h-4" strokeWidth={1.6} />
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-medium text-[#18181B]">
              Instalar en celular o computadora
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1 leading-relaxed">
              El Talar Come funciona como aplicación instalable (PWA). En Chrome o Edge
              podés tocar <strong>Instalar</strong>, y en iPhone elegir{' '}
              <strong>Compartir → Agregar a pantalla de inicio</strong>.
            </p>
            {canInstall && (
              <button
                type="button"
                onClick={onInstall}
                className="mt-3.5 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#18181B] text-[#18181B] hover:bg-[#18181B] hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Instalar ahora</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sign out with 2-step confirmation */}
      <div className="mt-6 flex justify-end">
        {!confirmLogout ? (
          <button
            type="button"
            onClick={() => setConfirmLogout(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-[#78716C] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.6} />
            <span>Cerrar sesión en este dispositivo</span>
          </button>
        ) : (
          <div className="w-full sm:w-auto bg-white border border-red-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs text-[#18181B] font-medium">
              ¿Seguro querés cerrar sesión en este dispositivo?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmLogout(false)}
                className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg border border-[#E7E5E0] text-xs font-medium text-[#57534E] hover:text-[#18181B] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-medium cursor-pointer"
              >
                Sí, cerrar sesión
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
