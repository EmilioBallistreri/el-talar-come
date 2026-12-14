import React, { useEffect, useState } from 'react';
import { BUSINESSES } from './data/businesses';
import { AppView, Business, MealCategory, UserProfile } from './types';
import {
  clearUserProfile,
  loadFavorites,
  loadUserProfile,
  saveFavorites,
  saveUserProfile,
} from './utils/storage';
import { RegistrationView } from './components/RegistrationView';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CategoryHome } from './components/CategoryHome';
import { BusinessListView } from './components/BusinessListView';
import { BusinessDetailModal } from './components/BusinessDetailModal';
import { ProfileView } from './components/ProfileView';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(() => loadUserProfile());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [currentView, setCurrentView] = useState<AppView>('inicio');
  const [activeCategory, setActiveCategory] = useState<MealCategory | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleRegister = (profile: UserProfile) => {
    saveUserProfile(profile);
    setUser(profile);
    setCurrentView('inicio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (profile: UserProfile) => {
    saveUserProfile(profile);
    setUser(profile);
  };

  const handleLogout = () => {
    clearUserProfile();
    setUser(null);
    setCurrentView('inicio');
    setActiveCategory(null);
  };

  const handleToggleFavorite = (businessId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(businessId)
        ? prev.filter((id) => id !== businessId)
        : [...prev, businessId];
      saveFavorites(next);
      return next;
    });
  };

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    if (view !== 'categoria') {
      setActiveCategory(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: MealCategory) => {
    setActiveCategory(category);
    setCurrentView('categoria');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeCategoryInList = (category: MealCategory | null) => {
    setActiveCategory(category);
    setCurrentView(category ? 'categoria' : 'explorar');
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
      <RegistrationView
        onRegister={handleRegister}
        totalBusinesses={BUSINESSES.length}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#18181B] flex flex-col">
      <Header
        user={user}
        currentView={currentView}
        favoritesCount={favorites.length}
        canInstall={installPrompt !== null}
        onInstall={handleInstall}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentView === 'inicio' && (
          <CategoryHome
            user={user}
            businesses={BUSINESSES}
            onSelectCategory={handleSelectCategory}
            onOpenExplore={() => handleNavigate('explorar')}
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
            onBackHome={() => handleNavigate('inicio')}
            onSelectCategory={handleChangeCategoryInList}
            onToggleFavorite={handleToggleFavorite}
            onSelectBusiness={setSelectedBusiness}
          />
        )}

        {currentView === 'perfil' && (
          <ProfileView
            user={user}
            canInstall={installPrompt !== null}
            onInstall={handleInstall}
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#E7E5E0] bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-6 flex items-center justify-between text-xs text-[#78716C]">
          <span>El Talar Come · Guía gastronómica de El Talar de Mendiolaza</span>
          <span>Av. Martín Tissera y alrededores · Córdoba, Argentina</span>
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
        onClose={() => setSelectedBusiness(null)}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
};

export default App;
