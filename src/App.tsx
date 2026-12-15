import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BUSINESSES } from './data/businesses';
import { isSupabaseConfigured } from './lib/supabase';
import {
  registerOrSyncUser,
  syncUserFavorites,
  updateUserProfile,
} from './services/userService';
import { AppView, Business, MealCategory, UserProfile } from './types';
import {
  clearUserProfile,
  loadFavorites,
  loadUserProfile,
} from './utils/storage';
import { RegistrationView } from './components/RegistrationView';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CategoryHome } from './components/CategoryHome';
import { BusinessListView } from './components/BusinessListView';
import { BusinessDetailModal } from './components/BusinessDetailModal';
import { ProfileView } from './components/ProfileView';
import { SuggestBusinessModal } from './components/SuggestBusinessModal';
import { AmbientBackground } from './components/AmbientBackground';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const VALID_CATEGORIES: MealCategory[] = [
  'desayunos',
  'almuerzos',
  'meriendas',
  'cenas',
  'postres',
];

interface ParsedRoute {
  view: AppView;
  category: MealCategory | null;
  businessId: string | null;
}

function parseHashRoute(hash: string): ParsedRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'inicio') {
    return { view: 'inicio', category: null, businessId: null };
  }

  const parts = clean.split('/').map(decodeURIComponent);

  if (parts[0] === 'comercio' && parts[1]) {
    return { view: 'explorar', category: null, businessId: parts[1] };
  }

  if (parts[0] === 'categoria' && VALID_CATEGORIES.includes(parts[1] as MealCategory)) {
    const bizIdx = parts.indexOf('comercio');
    return {
      view: 'categoria',
      category: parts[1] as MealCategory,
      businessId: bizIdx !== -1 && parts[bizIdx + 1] ? parts[bizIdx + 1] : null,
    };
  }

  if (parts[0] === 'explorar' || parts[0] === 'favoritos' || parts[0] === 'perfil') {
    const bizIdx = parts.indexOf('comercio');
    return {
      view: parts[0],
      category: null,
      businessId: bizIdx !== -1 && parts[bizIdx + 1] ? parts[bizIdx + 1] : null,
    };
  }

  return { view: 'inicio', category: null, businessId: null };
}

function buildHash(view: AppView, category: MealCategory | null, businessId: string | null): string {
  let base = '#inicio';
  if (view === 'categoria' && category) {
    base = `#categoria/${encodeURIComponent(category)}`;
  } else if (view !== 'inicio') {
    base = `#${view}`;
  }
  return businessId ? `${base}/comercio/${encodeURIComponent(businessId)}` : base;
}

export const App: React.FC = () => {
  const initialRoute = parseHashRoute(window.location.hash);

  const [user, setUser] = useState<UserProfile | null>(() => loadUserProfile());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [activeCategory, setActiveCategory] = useState<MealCategory | null>(
    initialRoute.category
  );
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(() =>
    initialRoute.businessId
      ? BUSINESSES.find((b) => b.id === initialRoute.businessId) ?? null
      : null
  );
  const [autoFocusSearch, setAutoFocusSearch] = useState(false);
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const didPushModalRef = useRef(false);

  // If an existing user registered locally before Supabase was enabled, silently sync them
  useEffect(() => {
    if (!isSupabaseConfigured || !user || user.id) return;
    let cancelled = false;
    registerOrSyncUser({
      nombre: user.nombre,
      telefono: user.telefono,
      email: user.email,
    }).then((res) => {
      if (!cancelled && res.syncedToCloud) {
        setUser(res.profile);
        setFavorites(res.favorites);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [user]);

  // Sync browser Back/Forward buttons & mobile back gesture with app views & modal
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseHashRoute(window.location.hash);
      setCurrentView(parsed.view);
      setActiveCategory(parsed.category);
      if (!parsed.businessId) {
        didPushModalRef.current = false;
      }
      setSelectedBusiness(
        parsed.businessId
          ? BUSINESSES.find((b) => b.id === parsed.businessId) ?? null
          : null
      );
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const pushRoute = useCallback(
    (view: AppView, category: MealCategory | null, business: Business | null) => {
      setCurrentView(view);
      setActiveCategory(category);
      setSelectedBusiness(business);

      const nextHash = buildHash(view, category, business ? business.id : null);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    },
    []
  );

  const handleRegister = async (input: {
    nombre: string;
    telefono: string;
    email: string;
  }) => {
    const res = await registerOrSyncUser(input);
    setUser(res.profile);
    setFavorites(res.favorites);
    // Preserve deep-linked business if user opened a shared link before registering
    if (!selectedBusiness) {
      pushRoute('inicio', null, null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = async (profile: UserProfile) => {
    const res = await updateUserProfile(profile);
    if (!res.error) {
      setUser(res.profile);
    }
    return { syncedToCloud: res.syncedToCloud, error: res.error };
  };

  const handleLogout = () => {
    clearUserProfile();
    setUser(null);
    pushRoute('inicio', null, null);
  };

  const handleToggleFavorite = (businessId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(businessId)
        ? prev.filter((id) => id !== businessId)
        : [...prev, businessId];
      void syncUserFavorites(user?.id, next);
      return next;
    });
  };

  const handleNavigate = (view: AppView) => {
    pushRoute(view, view === 'categoria' ? activeCategory : null, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: MealCategory) => {
    pushRoute('categoria', category, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenExplore = (focusSearch = false) => {
    setAutoFocusSearch(focusSearch);
    pushRoute('explorar', null, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeCategoryInList = (category: MealCategory | null) => {
    pushRoute(category ? 'categoria' : 'explorar', category, null);
  };

  const handleSelectBusiness = (business: Business) => {
    didPushModalRef.current = true;
    pushRoute(currentView, activeCategory, business);
  };

  const handleCloseBusinessModal = () => {
    if (didPushModalRef.current) {
      didPushModalRef.current = false;
      window.history.back();
    } else {
      pushRoute(currentView, activeCategory, null);
    }
  };

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  if (!user) {
    return (
      <div className="relative min-h-screen">
        <AmbientBackground />
        <RegistrationView
          onRegister={handleRegister}
          totalBusinesses={BUSINESSES.length}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-[#18181B] flex flex-col">
      <AmbientBackground />
      <Header
        user={user}
        currentView={currentView}
        favoritesCount={favorites.length}
        canInstall={installPrompt !== null}
        onInstall={handleInstall}
        onNavigate={handleNavigate}
        onQuickSearch={() => handleOpenExplore(true)}
      />

      <main className="flex-1">
        {currentView === 'inicio' && (
          <CategoryHome
            user={user}
            businesses={BUSINESSES}
            onSelectCategory={handleSelectCategory}
            onOpenExplore={handleOpenExplore}
            onOpenSuggest={() => setIsSuggestOpen(true)}
          />
        )}

        {(currentView === 'categoria' ||
          currentView === 'explorar' ||
          currentView === 'favoritos') && (
          <BusinessListView
            mode={currentView}
            activeCategory={currentView === 'favoritos' ? null : activeCategory}
            businesses={BUSINESSES}
            favorites={favorites}
            autoFocusSearch={autoFocusSearch}
            onAutoFocusConsumed={() => setAutoFocusSearch(false)}
            onBackHome={() => handleNavigate('inicio')}
            onSelectCategory={handleChangeCategoryInList}
            onToggleFavorite={handleToggleFavorite}
            onSelectBusiness={handleSelectBusiness}
          />
        )}

        {currentView === 'perfil' && (
          <ProfileView
            user={user}
            canInstall={installPrompt !== null}
            onInstall={handleInstall}
            onUpdateProfile={handleUpdateProfile}
            onOpenSuggest={() => setIsSuggestOpen(true)}
            onLogout={handleLogout}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#E2DDD3]/80 bg-[#F5F1E9]/65 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-6 flex items-center justify-between gap-4 text-xs text-[#78716C]">
          <span>El Talar Come · Guía gastronómica de El Talar de Mendiolaza</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setIsSuggestOpen(true)}
              className="hover:text-[#18181B] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Sugerir comercio o reportar cambio
            </button>
            <span>Av. Martín Tissera y alrededores · Córdoba</span>
          </div>
        </div>
      </footer>

      <BottomNav
        currentView={currentView}
        favoritesCount={favorites.length}
        onNavigate={handleNavigate}
      />

      <BusinessDetailModal
        business={selectedBusiness}
        isFavorite={
          selectedBusiness ? favorites.includes(selectedBusiness.id) : false
        }
        onClose={handleCloseBusinessModal}
        onToggleFavorite={handleToggleFavorite}
      />

      <SuggestBusinessModal
        isOpen={isSuggestOpen}
        user={user}
        onClose={() => setIsSuggestOpen(false)}
      />
    </div>
  );
};

export default App;
