export type MealCategory =
  | 'desayunos'
  | 'almuerzos'
  | 'meriendas'
  | 'cenas'
  | 'postres';

export type ServiceMode = 'salon' | 'retiro' | 'delivery';

export type AppView = 'inicio' | 'categoria' | 'explorar' | 'favoritos' | 'perfil';

export type SortMode = 'destacados' | 'abiertos' | 'az';

export interface TimeRange {
  /** Format "HH:MM" in 24h; close <= open means past midnight (e.g. "01:00" or "00:00") */
  open: string;
  close: string;
}

/** Map of JS day of week (0 = Domingo, 1 = Lunes, ..., 6 = Sábado) to opening intervals */
export type WeeklySchedule = Partial<Record<0 | 1 | 2 | 3 | 4 | 5 | 6, TimeRange[]>>;

export interface UserProfile {
  id?: string;
  nombre: string;
  telefono: string;
  email: string;
  registeredAt: string;
}

export interface CategoryInfo {
  id: MealCategory;
  title: string;
  subtitle: string;
  timeHint: string;
  description: string;
}

export interface Business {
  id: string;
  name: string;
  rubro: string;
  categories: MealCategory[];
  address: string;
  zone: string;
  hours: string;
  schedule?: WeeklySchedule;
  phone?: string;
  whatsapp?: string;
  description: string;
  specialties: string[];
  services: ServiceMode[];
  mapsQuery: string;
  logo: string;
  logoFit?: 'cover' | 'contain' | 'zoom';
  highlight?: string;
}
