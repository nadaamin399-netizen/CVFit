import React from 'react';
import { Briefcase, MoreVertical, Search, Plus, Trash2, Edit2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { JobProfile, ViewState } from '../types';
import { translations } from '../translations';
import { cn } from '../lib/utils';

interface ProfilesProps {
  profiles: JobProfile[];
  onChangeView: (view: ViewState) => void;
  onSelectProfile: (profile: JobProfile) => void;
  language: 'en' | 'ar';
}

export function Profiles({ profiles, onChangeView, onSelectProfile, language }: ProfilesProps) {
  const t = translations[language];
  const handleUseProfile = (profile: JobProfile) => {
    onSelectProfile(profile);
    onChangeView('screening');
  };
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">{t.profiles.title}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{t.profiles.subtitle}</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400", language === 'ar' ? "right-3" : "left-3")} />
            <input
              type="text"
              placeholder={t.profiles.searchPlaceholder}
              className={cn(
                "w-full py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm shadow-sm",
                language === 'ar' ? "pr-9 pl-4" : "pl-9 pr-4"
              )}
            />
          </div>
          <Button onClick={() => onChangeView('screening')} className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shrink-0">
            <Plus className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> {t.profiles.newProfile}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {profiles.map((profile) => (
          <Card key={profile.id} className="border-none shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden flex flex-col h-full">
            <CardContent className="p-6 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{profile.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{profile.industry}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-4 flex-1">
                <div>
                  <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">{t.screening.experience}</h4>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{profile.experience}+ {language === 'ar' ? 'سنوات' : 'Years'}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">{t.screening.skills}</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.slice(0, 4).map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 font-medium px-2 py-0.5 text-xs rounded-md">
                        {skill}
                      </Badge>
                    ))}
                    {profile.skills.length > 4 && (
                      <Badge variant="secondary" className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 font-medium px-2 py-0.5 text-xs rounded-md">
                        +{profile.skills.length - 4} {language === 'ar' ? 'أكثر' : 'more'}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex gap-2">
                <Button 
                  className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:hover:bg-indigo-900/50 dark:text-indigo-300 shadow-none border-none"
                  onClick={() => handleUseProfile(profile)}
                >
                  <CheckCircle2 className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> {t.profiles.useProfile}
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:text-indigo-400 dark:hover:bg-indigo-900/30"
                  onClick={() => alert(`Editing profile: ${profile.title}. This would open an edit modal in a full implementation.`)}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-gray-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-900/30"
                  onClick={() => {
                    const confirmMsg = language === 'ar' ? `هل أنت متأكد أنك تريد حذف الملف الشخصي "${profile.title}"؟` : `Are you sure you want to delete the profile "${profile.title}"?`;
                    if (confirm(confirmMsg)) {
                      alert(language === 'ar' ? 'تم حذف الملف الشخصي.' : 'Profile deleted.');
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
