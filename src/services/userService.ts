import { supabase } from '../lib/supabase';
import { UserProfile } from '../types';
import {
  loadFavorites,
  saveFavorites,
  saveUserProfile,
} from '../utils/storage';

interface DbUserRow {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  favoritos: string[] | null;
  created_at: string;
}

export interface RegisterResult {
  profile: UserProfile;
  favorites: string[];
  syncedToCloud: boolean;
}

/**
 * Registers or updates a user in Supabase (via secure RPC `registrar_usuario`),
 * restores their cloud favorites if returning on a new device, and persists locally.
 * Gracefully falls back to localStorage if Supabase is not configured or offline.
 */
export async function registerOrSyncUser(input: {
  nombre: string;
  telefono: string;
  email: string;
}): Promise<RegisterResult> {
  const cleanNombre = input.nombre.trim();
  const cleanTelefono = input.telefono.trim();
  const cleanEmail = input.email.trim().toLowerCase();
  const localFavs = loadFavorites();

  if (supabase) {
    try {
      const { data, error } = await supabase.rpc('registrar_usuario', {
        p_nombre: cleanNombre,
        p_telefono: cleanTelefono,
        p_email: cleanEmail,
      });

      const row = (Array.isArray(data) ? data[0] : data) as DbUserRow | undefined;

      if (!error && row?.id) {
        const mergedFavs = Array.from(
          new Set([...(row.favoritos ?? []), ...localFavs])
        );

        // If device had extra local favorites, push merged list back to cloud
        if (mergedFavs.length !== (row.favoritos ?? []).length) {
          void supabase.rpc('actualizar_favoritos', {
            p_id: row.id,
            p_favoritos: mergedFavs,
          });
        }

        const profile: UserProfile = {
          id: row.id,
          nombre: row.nombre,
          telefono: row.telefono,
          email: row.email,
          registeredAt: row.created_at,
        };

        saveUserProfile(profile);
        saveFavorites(mergedFavs);
        return { profile, favorites: mergedFavs, syncedToCloud: true };
      }
    } catch {
      // Fallback to local storage when offline or RPC unavailable
    }
  }

  const fallbackProfile: UserProfile = {
    nombre: cleanNombre,
    telefono: cleanTelefono,
    email: cleanEmail,
    registeredAt: new Date().toISOString(),
  };
  saveUserProfile(fallbackProfile);
  return { profile: fallbackProfile, favorites: localFavs, syncedToCloud: false };
}

/**
 * Updates user profile in Supabase (if connected) and localStorage.
 */
export async function updateUserProfile(
  profile: UserProfile
): Promise<{ profile: UserProfile; syncedToCloud: boolean; error?: string }> {
  const cleanNombre = profile.nombre.trim();
  const cleanTelefono = profile.telefono.trim();
  const cleanEmail = profile.email.trim().toLowerCase();

  if (supabase) {
    try {
      if (profile.id) {
        const { data, error } = await supabase.rpc('actualizar_perfil', {
          p_id: profile.id,
          p_nombre: cleanNombre,
          p_telefono: cleanTelefono,
          p_email: cleanEmail,
        });

        if (error) {
          if (error.code === '23505') {
            return {
              profile,
              syncedToCloud: false,
              error: 'Ese correo electrónico ya está registrado en otra cuenta.',
            };
          }
        } else {
          const row = (Array.isArray(data) ? data[0] : data) as DbUserRow | undefined;
          if (row?.id) {
            const updated: UserProfile = {
              id: row.id,
              nombre: row.nombre,
              telefono: row.telefono,
              email: row.email,
              registeredAt: row.created_at,
            };
            saveUserProfile(updated);
            return { profile: updated, syncedToCloud: true };
          }
        }
      } else {
        // User registered offline earlier — register now in cloud
        const res = await registerOrSyncUser({
          nombre: cleanNombre,
          telefono: cleanTelefono,
          email: cleanEmail,
        });
        return { profile: res.profile, syncedToCloud: res.syncedToCloud };
      }
    } catch {
      // Fall through to local save
    }
  }

  const localUpdated: UserProfile = {
    ...profile,
    nombre: cleanNombre,
    telefono: cleanTelefono,
    email: cleanEmail,
  };
  saveUserProfile(localUpdated);
  return { profile: localUpdated, syncedToCloud: false };
}

/**
 * Syncs favorites list to Supabase in the background whenever toggled.
 */
export async function syncUserFavorites(
  userId: string | undefined,
  favorites: string[]
): Promise<void> {
  saveFavorites(favorites);
  if (!supabase || !userId) return;

  try {
    await supabase.rpc('actualizar_favoritos', {
      p_id: userId,
      p_favoritos: favorites,
    });
  } catch {
    // Non-blocking background sync
  }
}

export interface BusinessSuggestionInput {
  tipo: 'nuevo' | 'cambio';
  nombreComercio: string;
  direccion: string;
  detalle: string;
  user: UserProfile;
}

/**
 * Saves a business suggestion / report to Supabase (`sugerencias` table)
 * and keeps a local backup.
 */
export async function submitBusinessSuggestion(
  input: BusinessSuggestionInput
): Promise<{ syncedToCloud: boolean }> {
  // Local backup
  try {
    const key = 'el_talar_come_suggestions_v1';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push({
      tipo: input.tipo,
      nombreComercio: input.nombreComercio.trim(),
      direccion: input.direccion.trim(),
      detalle: input.detalle.trim(),
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // Ignore local storage errors
  }

  if (!supabase) {
    return { syncedToCloud: false };
  }

  try {
    const { error } = await supabase.from('sugerencias').insert({
      tipo: input.tipo,
      nombre_comercio: input.nombreComercio.trim(),
      direccion: input.direccion.trim() || null,
      detalle: input.detalle.trim() || null,
      usuario_id: input.user.id ?? null,
      usuario_nombre: input.user.nombre,
      usuario_email: input.user.email,
      usuario_telefono: input.user.telefono,
    });
    return { syncedToCloud: !error };
  } catch {
    return { syncedToCloud: false };
  }
}
