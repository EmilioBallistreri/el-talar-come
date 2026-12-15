-- ============================================================================
-- El Talar Come — Esquema de base de datos en Supabase (PostgreSQL)
-- Ejecutá este script una sola vez en: Supabase -> SQL Editor -> New query
-- ============================================================================

-- 1. Tabla de usuarios registrados
CREATE TABLE IF NOT EXISTS public.usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  favoritos TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_usuarios_email ON public.usuarios (email);

-- 2. Tabla de sugerencias y reportes de la comunidad
CREATE TABLE IF NOT EXISTS public.sugerencias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo TEXT NOT NULL CHECK (tipo IN ('nuevo', 'cambio')),
  nombre_comercio TEXT NOT NULL,
  direccion TEXT,
  detalle TEXT,
  usuario_id UUID REFERENCES public.usuarios(id) ON DELETE SET NULL,
  usuario_nombre TEXT,
  usuario_email TEXT,
  usuario_telefono TEXT,
  estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'revisado', 'aplicado')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- Seguridad (Row Level Security)
-- Nadie puede leer la lista de usuarios ni de sugerencias desde el frontend;
-- únicamente vos podés verlos en el panel de Supabase (Table Editor).
-- ============================================================================

ALTER TABLE public.usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sugerencias ENABLE ROW LEVEL SECURITY;

-- En sugerencias permitimos únicamente insertar desde la app pública (anon)
DROP POLICY IF EXISTS "Permitir enviar sugerencias" ON public.sugerencias;
CREATE POLICY "Permitir enviar sugerencias"
  ON public.sugerencias
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (char_length(trim(nombre_comercio)) >= 2);

-- ============================================================================
-- Funciones RPC seguras (SECURITY DEFINER)
-- Permiten registrar/iniciar sesión, editar el propio perfil y sincronizar
-- favoritos sin exponer correos ni teléfonos de otros usuarios.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.registrar_usuario(
  p_nombre TEXT,
  p_telefono TEXT,
  p_email TEXT
)
RETURNS TABLE (
  id UUID,
  nombre TEXT,
  telefono TEXT,
  email TEXT,
  favoritos TEXT[],
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email TEXT := lower(trim(p_email));
  v_nombre TEXT := trim(p_nombre);
  v_telefono TEXT := trim(p_telefono);
BEGIN
  IF char_length(v_nombre) < 2 THEN
    RAISE EXCEPTION 'Nombre inválido';
  END IF;
  IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Correo electrónico inválido';
  END IF;

  RETURN QUERY
  INSERT INTO public.usuarios (nombre, telefono, email)
  VALUES (v_nombre, v_telefono, v_email)
  ON CONFLICT (email) DO UPDATE
    SET nombre = EXCLUDED.nombre,
        telefono = EXCLUDED.telefono,
        updated_at = now()
  RETURNING
    usuarios.id,
    usuarios.nombre,
    usuarios.telefono,
    usuarios.email,
    usuarios.favoritos,
    usuarios.created_at;
END;
$$;

CREATE OR REPLACE FUNCTION public.actualizar_perfil(
  p_id UUID,
  p_nombre TEXT,
  p_telefono TEXT,
  p_email TEXT
)
RETURNS TABLE (
  id UUID,
  nombre TEXT,
  telefono TEXT,
  email TEXT,
  favoritos TEXT[],
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email TEXT := lower(trim(p_email));
  v_nombre TEXT := trim(p_nombre);
  v_telefono TEXT := trim(p_telefono);
BEGIN
  IF char_length(v_nombre) < 2 THEN
    RAISE EXCEPTION 'Nombre inválido';
  END IF;
  IF v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Correo electrónico inválido';
  END IF;

  RETURN QUERY
  UPDATE public.usuarios
  SET nombre = v_nombre,
      telefono = v_telefono,
      email = v_email,
      updated_at = now()
  WHERE usuarios.id = p_id
  RETURNING
    usuarios.id,
    usuarios.nombre,
    usuarios.telefono,
    usuarios.email,
    usuarios.favoritos,
    usuarios.created_at;
END;
$$;

CREATE OR REPLACE FUNCTION public.actualizar_favoritos(
  p_id UUID,
  p_favoritos TEXT[]
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.usuarios
  SET favoritos = COALESCE(p_favoritos, '{}'),
      updated_at = now()
  WHERE usuarios.id = p_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.registrar_usuario(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.actualizar_perfil(UUID, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.actualizar_favoritos(UUID, TEXT[]) TO anon, authenticated;
