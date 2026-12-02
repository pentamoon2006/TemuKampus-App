import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type {
  CategoryFilter,
  FoundItem,
  ItemStatus,
  PageRoute,
  SearchFilterState,
  User,
} from './types';
import {
  DEMO_USER,
  loadItems,
  loadSessionUserId,
  loadUsers,
  saveItems,
  saveSessionUserId,
  saveUsers,
} from './utils/storage';
import { isPublicItem } from './utils/logic';
import { WelcomeSplash } from './components/WelcomeSplash';
import { LandingView } from './components/LandingView';
import { LoginView, RegisterView } from './components/AuthViews';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { DetailView } from './components/DetailView';
import { ReportView } from './components/ReportView';
import { ProfileView } from './components/ProfileView';
import { BottomNav } from './components/BottomNav';

const INITIAL_FILTERS: SearchFilterState = {
  query: '',
  category: 'Semua',
  location: '',
  sortOrder: 'terbaru',
};

export default function App() {
  const [users, setUsers] = useState<User[]>(() => loadUsers());
  const [items, setItems] = useState<FoundItem[]>(() => loadItems());
  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      saveSessionUserId(DEMO_USER.id);
      return DEMO_USER.id;
    }
    return loadSessionUserId();
  });

  const currentUser = users.find((u) => u.id === currentUserId) ?? null;

  const [route, setRoute] = useState<PageRoute>(() =>
    currentUser ? 'home' : 'landing'
  );
  const [showWelcomeSplash, setShowWelcomeSplash] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    return !currentUserId;
  });
  const [previousRoute, setPreviousRoute] = useState<PageRoute>('home');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [homeCategory, setHomeCategory] = useState<CategoryFilter>('Semua');
  const [searchFilters, setSearchFilters] =
    useState<SearchFilterState>(INITIAL_FILTERS);
  const [homeSuccessMessage, setHomeSuccessMessage] = useState<string | null>(
    null
  );

  // Sync changes to localStorage
  useEffect(() => {
    saveUsers(users);
  }, [users]);

  useEffect(() => {
    saveItems(items);
  }, [items]);

  const handleLoginSuccess = (user: User) => {
    setCurrentUserId(user.id);
    saveSessionUserId(user.id);
    setRoute('home');
  };

  const handleInstantDemo = () => {
    const existingDemo = users.find((u) => u.id === DEMO_USER.id);
    if (!existingDemo) {
      setUsers((prev) => [DEMO_USER, ...prev]);
    }
    setCurrentUserId(DEMO_USER.id);
    saveSessionUserId(DEMO_USER.id);
    setRoute('home');
  };

  const handleRegister = (newUser: User) => {
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    saveSessionUserId(newUser.id);
    setRoute('home');
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    saveSessionUserId(null);
    setSelectedItemId(null);
    setHomeSuccessMessage(null);
    setRoute('landing');
  };

  const handleOpenDetail = (itemId: string) => {
    if (route !== 'detail') {
      setPreviousRoute(route);
    }
    setSelectedItemId(itemId);
    setRoute('detail');
    window.scrollTo({ top: 0 });
  };

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0 });
  };

  const handleSubmitReport = (newItem: FoundItem) => {
    setItems((prev) => [newItem, ...prev]);
    setHomeCategory('Semua');
    setHomeSuccessMessage(
      `Laporan "${newItem.name}" berhasil dipublikasikan.`
    );
    setRoute('home');
    window.scrollTo({ top: 0 });
  };

  const handleUpdateProfile = (updates: {
    name: string;
    nim: string;
    whatsapp: string;
  }) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
    );
    // Keep finder contact details on user's existing reports aligned
    setItems((prev) =>
      prev.map((it) =>
        it.finderId === currentUser.id
          ? {
              ...it,
              finderName: updates.name,
              finderWhatsapp: updates.whatsapp,
            }
          : it
      )
    );
  };

  const handleChangeItemStatus = (itemId: string, nextStatus: ItemStatus) => {
    setItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, status: nextStatus } : it))
    );
  };

  const activeItemsCount = items.filter(isPublicItem).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex justify-center">
      <div className="w-full max-w-[480px] min-h-screen bg-white shadow-[0_0_40px_rgba(15,23,42,0.08)] border-x border-slate-200/70 relative overflow-x-hidden">
        {!currentUser ? (
          <AnimatePresence mode="wait">
            {showWelcomeSplash ? (
              <motion.div
                key="welcome-splash"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <WelcomeSplash
                  activeItemsCount={activeItemsCount}
                  onComplete={() => setShowWelcomeSplash(false)}
                />
              </motion.div>
            ) : route === 'login' ? (
              <motion.div
                key="login"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <LoginView
                  users={users}
                  onBack={() => setRoute('landing')}
                  onGoRegister={() => setRoute('register')}
                  onSuccess={handleLoginSuccess}
                />
              </motion.div>
            ) : route === 'register' ? (
              <motion.div
                key="register"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <RegisterView
                  users={users}
                  onBack={() => setRoute('landing')}
                  onGoLogin={() => setRoute('login')}
                  onRegister={handleRegister}
                />
              </motion.div>
            ) : (
              <motion.div
                key="landing"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <LandingView
                  onGoLogin={() => setRoute('login')}
                  onGoRegister={() => setRoute('register')}
                  onInstantDemo={handleInstantDemo}
                  onReplayWelcome={() => setShowWelcomeSplash(true)}
                  activeItemsCount={activeItemsCount}
                />
              </motion.div>
            )}
          </AnimatePresence>
        ) : (
          <>
            <main>
              {route === 'home' && (
                <HomeView
                  user={currentUser}
                  items={items}
                  selectedCategory={homeCategory}
                  onSelectCategory={setHomeCategory}
                  onSelectItem={handleOpenDetail}
                  onGoSearch={() => handleNavigate('search')}
                  successMessage={homeSuccessMessage}
                  onDismissSuccess={() => setHomeSuccessMessage(null)}
                />
              )}

              {route === 'search' && (
                <SearchView
                  items={items}
                  filters={searchFilters}
                  onChangeFilters={setSearchFilters}
                  onResetFilters={() => setSearchFilters(INITIAL_FILTERS)}
                  onSelectItem={handleOpenDetail}
                />
              )}

              {route === 'detail' && (
                <DetailView
                  item={items.find((it) => it.id === selectedItemId)}
                  onBack={() =>
                    handleNavigate(
                      previousRoute === 'detail' ? 'home' : previousRoute
                    )
                  }
                />
              )}

              {route === 'report' && (
                <ReportView
                  user={currentUser}
                  onSubmitReport={handleSubmitReport}
                />
              )}

              {route === 'profile' && (
                <ProfileView
                  user={currentUser}
                  userItems={items.filter(
                    (it) => it.finderId === currentUser.id
                  )}
                  onUpdateProfile={handleUpdateProfile}
                  onChangeItemStatus={handleChangeItemStatus}
                  onSelectItem={handleOpenDetail}
                  onLogout={handleLogout}
                />
              )}
            </main>

            <BottomNav activeRoute={route} onNavigate={handleNavigate} />
          </>
        )}
      </div>
    </div>
  );
}
