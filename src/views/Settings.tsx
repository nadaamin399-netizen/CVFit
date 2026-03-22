import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Key, User, Globe, Moon, Sun, Monitor, Camera } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ViewState } from '../types';
import { cn } from '../lib/utils';
import { translations } from '../translations';

interface SettingsProps {
  onChangeView: (view: ViewState) => void;
  darkMode: boolean;
  onToggleDarkMode: (dark: boolean) => void;
  language: 'en' | 'ar';
  onLanguageChange: (lang: 'en' | 'ar') => void;
}

export function Settings({ onChangeView, darkMode, onToggleDarkMode, language, onLanguageChange }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'api'>('profile');
  const t = translations[language];

  const handleSave = () => {
    alert(t.settings.settingsSaved);
  };

  const handleAvatarChange = () => {
    alert('Avatar change functionality would open a file picker here.');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">{t.settings.title}</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{t.settings.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Settings Navigation */}
        <div className="md:col-span-1 space-y-1">
          {[
            { id: 'profile', label: t.settings.profileInfo, icon: User },
            { id: 'notifications', label: language === 'ar' ? 'التنبيهات' : 'Notifications', icon: Bell },
            { id: 'security', label: language === 'ar' ? 'الأمان' : 'Security', icon: Shield },
            { id: 'api', label: language === 'ar' ? 'مفاتيح API' : 'API Keys', icon: Key },
          ].map((item) => (
            <Button 
              key={item.id}
              variant={activeTab === item.id ? "secondary" : "ghost"} 
              className={cn(
                "w-full justify-start text-left rtl:text-right font-medium",
                activeTab === item.id 
                  ? "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-300 dark:hover:bg-indigo-900/50"
                  : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              )}
              onClick={() => setActiveTab(item.id as any)}
            >
              <item.icon className={cn("w-4 h-4", language === 'ar' ? "ml-3" : "mr-3")} /> {item.label}
            </Button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="md:col-span-3 space-y-6">
          {activeTab === 'profile' ? (
            <>
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle>{t.settings.profileInfo}</CardTitle>
                  <CardDescription>{language === 'ar' ? 'تحديث تفاصيلك الشخصية وملفك العام.' : 'Update your personal details and public profile.'}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-2xl font-bold">
                      JD
                    </div>
                    <div>
                      <Button variant="outline" size="sm" className="mb-2" onClick={handleAvatarChange}>
                        <Camera className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> {language === 'ar' ? 'تغيير الصورة' : 'Change Avatar'}
                      </Button>
                      <p className="text-xs text-gray-500 dark:text-gray-400">JPG, GIF or PNG. 1MB max.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label={language === 'ar' ? 'الاسم الأول' : 'First Name'} defaultValue="John" />
                    <Input label={language === 'ar' ? 'اسم العائلة' : 'Last Name'} defaultValue="Doe" />
                  </div>
                  <Input label={language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'} defaultValue="john.doe@example.com" type="email" />
                  <Input label={language === 'ar' ? 'الشركة' : 'Company'} defaultValue="Acme Corp" />
                  
                  <div className="pt-4 flex justify-end">
                    <Button 
                      className="bg-indigo-600 hover:bg-indigo-700 text-white"
                      onClick={handleSave}
                    >
                      {t.settings.saveChanges}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle>{t.settings.preferences}</CardTitle>
                  <CardDescription>{language === 'ar' ? 'تخصيص تجربة التطبيق الخاصة بك.' : 'Customize your application experience.'}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">{t.settings.language}</h4>
                    <div className="flex gap-3">
                      <Button 
                        variant="outline" 
                        className={cn(
                          "flex-1 justify-center",
                          language === 'en' && "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300"
                        )}
                        onClick={() => onLanguageChange('en')}
                      >
                        <Globe className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> English
                      </Button>
                      <Button 
                        variant="outline" 
                        className={cn(
                          "flex-1 justify-center",
                          language === 'ar' && "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300"
                        )}
                        onClick={() => onLanguageChange('ar')}
                      >
                        <Globe className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> العربية
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">{t.settings.theme}</h4>
                    <div className="flex gap-3">
                      <Button 
                        variant="outline" 
                        className={cn(
                          "flex-1 justify-center",
                          !darkMode && "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300"
                        )}
                        onClick={() => onToggleDarkMode(false)}
                      >
                        <Sun className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> {t.settings.light}
                      </Button>
                      <Button 
                        variant="outline" 
                        className={cn(
                          "flex-1 justify-center",
                          darkMode && "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300"
                        )}
                        onClick={() => onToggleDarkMode(true)}
                      >
                        <Moon className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> {t.settings.dark}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="border-none shadow-sm">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} {language === 'ar' ? 'إعدادات' : 'Settings'}
                </h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                  {language === 'ar' ? 'هذا القسم قيد التطوير حالياً. ستتمكن من إدارة إعداداتك هنا قريباً.' : "This section is currently under development. You'll be able to manage your settings here soon."}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
