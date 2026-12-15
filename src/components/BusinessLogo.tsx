import React, { useState } from 'react';

interface BusinessLogoProps {
  src: string;
  name: string;
  fit?: 'cover' | 'contain' | 'zoom';
  size?: 'sm' | 'md' | 'lg' | 'card' | 'xl';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-11 h-11 rounded-xl',
  md: 'w-14 h-14 rounded-xl',
  lg: 'w-20 h-20 rounded-2xl',
  card: 'w-20 h-20 sm:w-28 sm:h-28 rounded-2xl',
  xl: 'w-24 h-24 sm:w-28 sm:h-28 rounded-2xl',
};

export const BusinessLogo: React.FC<BusinessLogoProps> = ({
  src,
  name,
  fit = 'cover',
  size = 'md',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  const initials = name
    .replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ\s]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  const imgFitClass =
    fit === 'contain'
      ? 'w-full h-full object-contain p-2 sm:p-2.5'
      : fit === 'zoom'
      ? 'w-full h-full object-cover scale-[1.55]'
      : 'w-full h-full object-cover';

  return (
    <div
      className={`${SIZE_CLASSES[size]} bg-white border border-[#E7E5E0] shadow-[0_6px_20px_rgba(24,24,27,0.06)] overflow-hidden flex items-center justify-center shrink-0 ${className}`}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={`Logo de ${name}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={imgFitClass}
        />
      ) : (
        <span className="font-editorial text-xl font-medium text-[#18181B]">
          {initials}
        </span>
      )}
    </div>
  );
};
