import React, { useState } from 'react';
import { ArrowRight, Loader2, MapPin, ShieldCheck } from 'lucide-react';

interface RegistrationViewProps {
  onRegister: (input: {
    nombre: string;
    telefono: string;
    email: string;
  }) => Promise<void>;
  totalBusinesses: number;
}

export const RegistrationView: React.FC<RegistrationViewProps> = ({
  onRegister,
  totalBusinesses,
}) => {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    nombre?: string;
    telefono?: string;
    email?: string;
  }>({});

  const validate = () => {
    const nextErrors: typeof errors = {};
    const trimmedName = nombre.trim();
    const cleanedPhone = telefono.replace(/[^\d+]/g, '');
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.nombre = 'Ingresá tu nombre completo.';
    }

    if (cleanedPhone.replace(/\D/g, '').length < 8) {
      nextErrors.telefono = 'Ingresá un número de teléfono válido (ej. 351 123 4567).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Ingresá un correo electrónico válido.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      await onRegister({
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        email: email.trim().toLowerCase(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen text-[#18181B] flex flex-col lg:flex-row">
      {/* Editorial Brand Column (Desktop Left / Mobile Top) with subtle dark ambient glow */}
      <div className="relative overflow-hidden lg:w-1/2 bg-[#161619] text-[#FAFAF8] px-6 py-10 sm:px-12 lg:px-16 lg:py-16 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="ambient-orb-1 pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 163, 115, 0.55) 0%, rgba(22, 22, 25, 0) 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="ambient-orb-2 pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(140, 160, 138, 0.45) 0%, rgba(22, 22, 25, 0) 72%)',
          }}
        />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4A373] font-medium">
            <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>El Talar de Mendiolaza · Córdoba</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight mt-6 leading-[1.08]">
            El Talar Come
          </h1>

          <p className="mt-5 text-[#A8A29E] text-base sm:text-lg leading-relaxed max-w-md font-normal">
            La guía gastronómica de tu barrio. Descubrí dónde desayunar, almorzar,
            merendar, cenar o elegir un postre a lo largo de El Talar de Mendiolaza en un solo lugar.
          </p>
        </div>

        <div className="relative z-10 mt-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-6 max-w-md">
          <div>
            <p className="font-editorial text-2xl sm:text-3xl text-[#FAFAF8]">
              {totalBusinesses}
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] mt-1">
              Comercios relevados
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl sm:text-3xl text-[#FAFAF8]">5</p>
            <p className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] mt-1">
              Categorías gastronómicas
            </p>
          </div>
        </div>
      </div>

      {/* Registration Form Column */}
      <div className="lg:w-1/2 flex-1 flex items-center justify-center px-6 py-10 sm:px-12 lg:px-16">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-md border border-[#E7E3DA] rounded-2xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(24,24,27,0.06)]">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.18em] text-[#78716C] font-medium">
              Acceso por única vez
            </p>
            <h2 className="font-editorial text-3xl text-[#18181B] mt-2">
              Creá tu perfil
            </h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              Completá tus datos para ingresar. Tu sesión quedará iniciada de manera
              automática en este dispositivo.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="reg-nombre"
                className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2"
              >
                Nombre y apellido
              </label>
              <input
                id="reg-nombre"
                type="text"
                autoComplete="name"
                disabled={submitting}
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value);
                  if (errors.nombre) setErrors((prev) => ({ ...prev, nombre: undefined }));
                }}
                placeholder="Ej. Martín Gómez"
                className={`w-full bg-white border rounded-lg px-4 py-3 text-base sm:text-sm text-[#18181B] placeholder:text-[#A8A29E] outline-none transition-colors ${
                  errors.nombre
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-[#E7E5E0] focus:border-[#18181B]'
                }`}
              />
              {errors.nombre && (
                <p className="mt-1.5 text-xs text-red-700">{errors.nombre}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-telefono"
                className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2"
              >
                Número de teléfono
              </label>
              <input
                id="reg-telefono"
                type="tel"
                autoComplete="tel"
                disabled={submitting}
                value={telefono}
                onChange={(e) => {
                  setTelefono(e.target.value);
                  if (errors.telefono)
                    setErrors((prev) => ({ ...prev, telefono: undefined }));
                }}
                placeholder="Ej. 351 123 4567"
                className={`w-full bg-white border rounded-lg px-4 py-3 text-base sm:text-sm text-[#18181B] placeholder:text-[#A8A29E] outline-none transition-colors ${
                  errors.telefono
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-[#E7E5E0] focus:border-[#18181B]'
                }`}
              />
              {errors.telefono && (
                <p className="mt-1.5 text-xs text-red-700">{errors.telefono}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2"
              >
                Correo electrónico
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                disabled={submitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="Ej. martin@correo.com"
                className={`w-full bg-white border rounded-lg px-4 py-3 text-base sm:text-sm text-[#18181B] placeholder:text-[#A8A29E] outline-none transition-colors ${
                  errors.email
                    ? 'border-red-600 focus:border-red-700'
                    : 'border-[#E7E5E0] focus:border-[#18181B]'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 bg-[#18181B] hover:bg-[#27272A] disabled:opacity-70 active:scale-[0.995] text-[#FAFAF8] font-medium text-sm py-3.5 px-5 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
                  <span>Ingresando...</span>
                </>
              ) : (
                <>
                  <span>Ingresar a El Talar Come</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-start gap-2.5 text-xs text-[#78716C] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#78716C] shrink-0 mt-0.5" strokeWidth={1.5} />
            <p>
              Tu sesión se mantiene iniciada automáticamente. Si ya te registraste en otro
              dispositivo con el mismo correo, tus favoritos se sincronizarán al ingresar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
