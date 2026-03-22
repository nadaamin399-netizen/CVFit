import React from 'react';
import { LayoutDashboard, FileSearch, Users, Settings, Briefcase, Palette, Users2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { ViewState } from '../types';
import { translations } from '../translations';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  language: 'en' | 'ar';
}

export function Sidebar({ currentView, onChangeView, language }: SidebarProps) {
  const t = translations[language];
  
  const navItems = [
    { id: 'dashboard', label: t.common.dashboard, icon: LayoutDashboard },
    { id: 'screening', label: t.common.screening, icon: FileSearch },
    { id: 'profiles', label: t.common.profiles, icon: Briefcase },
    { id: 'results', label: t.common.candidates, icon: Users },
    { id: 'team', label: t.common.team, icon: Users2 },
    { id: 'settings', label: t.common.settings, icon: Settings },
    { id: 'design-system', label: t.common.designSystem, icon: Palette },
  ] as const;

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r rtl:border-r-0 rtl:border-l border-gray-200 dark:border-gray-800 h-screen sticky top-0 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400 font-bold text-xl tracking-tight">
          <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg flex items-center justify-center">
            <FileSearch className="w-5 h-5" />
          </div>
          ScreenAI
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id as ViewState)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left rtl:text-right",
              currentView === item.id || (currentView === 'candidate-details' && item.id === 'results')
                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-medium text-sm">
            HR
          </div>
          <div className="flex flex-col text-left rtl:text-right">
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{t.common.hrManager}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">admin@company.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
