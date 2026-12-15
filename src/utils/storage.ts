import { MealCategory, UserProfile } from '../types';

const USER_STORAGE_KEY = 'el_talar_come_user_v1';
const FAVORITES_STORAGE_KEY = 'el_talar_come_favorites_v1';

export function loadUserProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserProfile;
    if (parsed && parsed.nombre && parsed.telefono && parsed.email) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(profile));
}

export function clearUserProfile(): void {
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveFavorites(ids: string[]): void {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
}

export function getSuggestedCategoryByTime(now: Date = new Date()): {
  category: MealCategory;
  greeting: string;
  label: string;
} {
  const hour = now.getHours();
  const greeting =
    hour >= 6 && hour < 12
      ? 'Buen día'
      : hour >= 12 && hour < 20
      ? 'Buenas tardes'
      : 'Buenas noches';

  if (hour >= 6 && hour < 11) {
    return {
      category: 'desayunos',
      greeting,
      label: 'Ideal para desayunar ahora',
    };
  }
  if (hour >= 11 && hour < 16) {
    return {
      category: 'almuerzos',
      greeting,
      label: 'Opciones para el almuerzo',
    };
  }
  if (hour >= 16 && hour < 20) {
    return {
      category: 'meriendas',
      greeting,
      label: 'Momento de merienda',
    };
  }
  return {
    category: 'cenas',
    greeting,
    label: 'Propuestas para cenar hoy',
  };
}

export function buildGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildWhatsAppUrl(whatsapp: string, businessName: string): string {
  const digits = whatsapp.replace(/\D/g, '');
  const text = encodeURIComponent(
    `Hola ${businessName}, te escribo desde la app El Talar Come para consultar por el menú y horarios.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildBusinessShareUrl(businessId: string): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#comercio/${encodeURIComponent(businessId)}`;
}
