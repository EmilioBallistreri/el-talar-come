export type MealCategory =
  | 'desayunos'
  | 'almuerzos'
  | 'meriendas'
  | 'cenas'
  | 'postres';

export type ServiceMode = 'salon' | 'retiro' | 'delivery';

export type AppView = 'inicio' | 'categoria' | 'explorar' | 'favoritos' | 'perfil';

export interface UserProfile {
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
  phone?: string;
  whatsapp?: string;
  description: string;
  specialties: string[];
  services: ServiceMode[];
  mapsQuery: string;
  logo: string;
  logoFit?: 'cover' | 'contain' | 'zoom';
  images: string[];
  highlight?: string;
}
