import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, Briefcase, Save, Star, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { ViewState, JobProfile } from '../types';
import { translations } from '../translations';
import { cn } from '../lib/utils';

interface ScreeningProps {
  onChangeView: (view: ViewState) => void;
  onAnalyze: (files: File[], requirements: any) => void;
  isAnalyzing: boolean;
  selectedProfile?: JobProfile | null;
  onSaveProfile?: (profile: Omit<JobProfile, 'id'>) => void;
  language: 'en' | 'ar';
}

export function Screening({ onChangeView, onAnalyze, isAnalyzing, selectedProfile, onSaveProfile, language }: ScreeningProps) {
  const t = translations[language];
  const [cvFiles, setCvFiles] = useState<File[]>([]);
  const [jobTitle, setJobTitle] = useState(selectedProfile?.title || '');
  const [experience, setExperience] = useState(selectedProfile?.experience?.toString() || '3');
  const [skills, setSkills] = useState(selectedProfile?.skills?.join(', ') || '');
  const [industry, setIndustry] = useState(selectedProfile?.industry || '');
  const [activeTab, setActiveTab] = useState<'new' | 'saved'>('new');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Update fields if selectedProfile changes
  React.useEffect(() => {
    if (selectedProfile) {
      setJobTitle(selectedProfile.title);
      setExperience(selectedProfile.experience.toString());
      setSkills(selectedProfile.skills.join(', '));
      setIndustry(selectedProfile.industry);
    }
  }, [selectedProfile]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setCvFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setCvFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = () => {
    if (cvFiles.length === 0) return;
    onAnalyze(cvFiles, { jobTitle, experience, skills, industry });
  };

  const handleSaveAsProfile = () => {
    if (!jobTitle) return;
    onSaveProfile?.({
      title: jobTitle,
      experience: parseInt(experience),
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
      industry
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
          {language === 'ar' ? 'فحص جديد' : 'New Screening'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {t.screening.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Section A: Upload CVs */}
        <Card className="border-none shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-500" />
              {t.screening.uploadCvs}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div 
              className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-10 text-center hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">
                {t.screening.dropFiles}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.screening.supportedFormats}</p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                multiple
              />
            </div>

            {cvFiles.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {language === 'ar' ? `الملفات المحملة (${cvFiles.length})` : `Uploaded Files (${cvFiles.length})`}
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => setCvFiles([])} className="text-rose-500 hover:text-rose-600">
                    {language === 'ar' ? 'مسح الكل' : 'Clear All'}
                  </Button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {cvFiles.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <FileText className="w-4 h-4 text-gray-400 shrink-0" />
                        <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{file.name}</span>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeFile(idx)} className="h-8 w-8 text-gray-400 hover:text-rose-500 shrink-0">
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section B: Job Requirements */}
        <Card className="border-none shadow-sm h-fit">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-500" />
                {language === 'ar' ? 'متطلبات الوظيفة' : 'Job Requirements'}
              </CardTitle>
            </div>
            <div className="flex gap-2 mt-4 border-b border-gray-100 dark:border-gray-800 pb-2">
              <button 
                onClick={() => setActiveTab('new')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'new' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                {language === 'ar' ? 'إنشاء جديد' : 'Create New'}
              </button>
              <button 
                onClick={() => setActiveTab('saved')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'saved' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                {t.profiles.title}
              </button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 pt-2">
            {activeTab === 'new' ? (
              <>
                <Input
                  label={t.screening.jobTitle}
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder={language === 'ar' ? 'مثلاً: مطور واجهات أمامية أول' : 'e.g. Senior Frontend Developer'}
                />
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t.screening.experience}
                    </label>
                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      {experience} {language === 'ar' ? 'سنوات' : 'years'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-indigo-600"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0</span>
                    <span>15+</span>
                  </div>
                </div>

                <Input
                  label={language === 'ar' ? 'الصناعة' : 'Industry'}
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder={language === 'ar' ? 'مثلاً: التكنولوجيا، الرعاية الصحية' : 'e.g. Technology, Healthcare'}
                />
                
                <Textarea
                  label={t.screening.skills}
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder={language === 'ar' ? 'مثلاً: React, TypeScript, Node.js' : 'e.g. React, TypeScript, Node.js'}
                  rows={3}
                />

                <div className="flex justify-end pt-2">
                  <Button variant="outline" className="gap-2" onClick={handleSaveAsProfile}>
                    <Save className="w-4 h-4" />
                    {t.screening.saveAsProfile}
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Briefcase className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
                <p>{language === 'ar' ? 'اختر ملفاً شخصياً محفوظاً من مكتبتك.' : 'Select a saved profile from your library.'}</p>
                <Button variant="outline" className="mt-4" onClick={() => onChangeView('profiles')}>
                  {language === 'ar' ? 'عرض الملفات الشخصية' : 'View Profiles'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* CTA */}
      <div className="flex justify-end pt-4">
        <Button 
          size="lg" 
          className="w-full md:w-auto px-12 py-6 text-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-xl transition-all"
          onClick={handleAnalyze}
          disabled={cvFiles.length === 0 || !jobTitle}
        >
          <Star className={cn("w-5 h-5", language === 'ar' ? "ml-2" : "mr-2")} />
          {t.screening.startAnalysis}
        </Button>
      </div>
    </div>
  );
}
