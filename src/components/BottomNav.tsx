import React from 'react';
import { Home, Search, PlusCircle, User } from 'lucide-react';
import type { PageRoute } from '../types';

interface BottomNavProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeRoute,
  onNavigate,
}) => {
  const navItems: {
    route: PageRoute;
    label: string;
    icon: React.FC<{ size?: number; strokeWidth?: number }>;
  }[] = [
    { route: 'home', label: 'Home', icon: Home },
    { route: 'search', label: 'Search', icon: Search },
    { route: 'report', label: 'Laporkan', icon: PlusCircle },
    { route: 'profile', label: 'User', icon: User },
  ];

  const resolvedRoute = activeRoute === 'detail' ? 'home' : activeRoute;

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 bg-white/95 backdrop-blur-md border-t border-slate-200"
    >
      <div className="grid grid-cols-4 items-center h-[60px]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = resolvedRoute === item.route;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] ${
                isActive
                  ? 'text-[#2563EB]'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-[#2563EB]"
                />
              )}
              <Icon size={20} strokeWidth={isActive ? 2.4 : 1.9} />
              <span
                className={`text-[11px] leading-tight whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
