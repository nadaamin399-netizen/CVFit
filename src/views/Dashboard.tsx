import React from 'react';
import { FileText, Users, Star, ArrowRight, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ViewState, Candidate } from '../types';
import { translations } from '../translations';
import { cn } from '../lib/utils';

interface DashboardProps {
  onChangeView: (view: ViewState) => void;
  candidates: Candidate[];
  language: 'en' | 'ar';
}

export function Dashboard({ onChangeView, candidates, language }: DashboardProps) {
  const t = translations[language];
  const totalCVs = candidates.length;
  const avgScore = totalCVs > 0 ? Math.round(candidates.reduce((acc, c) => acc + c.score, 0) / totalCVs) : 0;
  const topCandidatesCount = candidates.filter(c => c.score >= 85).length;

  const stats = [
    { label: language === 'ar' ? 'إجمالي السير الذاتية المحللة' : 'Total CVs Analyzed', value: totalCVs.toString(), icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { label: language === 'ar' ? 'متوسط درجة المرشح' : 'Avg Candidate Score', value: `${avgScore}%`, icon: Star, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: language === 'ar' ? 'أفضل المرشحين' : 'Top Candidates', value: topCandidatesCount.toString(), icon: Users, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  const topCandidates = [...candidates].sort((a, b) => b.score - a.score).slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
            {t.dashboard.greeting} {language === 'ar' ? 'فريق الموارد البشرية' : 'HR Team'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {t.dashboard.subtitle}
          </p>
        </div>
        <Button 
          onClick={() => onChangeView('screening')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all"
        >
          {t.screening.startAnalysis}
          <ArrowRight className={cn("w-4 h-4", language === 'ar' ? "mr-2 rotate-180" : "ml-2")} />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} dark:bg-opacity-20`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>{language === 'ar' ? 'عمليات الفحص الأخيرة' : 'Recent Screenings'}</CardTitle>
          </CardHeader>
          <CardContent>
            {candidates.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">{candidates[0]?.jobTitle || 'Recent Job'}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {language === 'ar' 
                          ? `${candidates.length} مرشحين تم تحليلهم • الآن` 
                          : `${candidates.length} candidates analyzed • Just now`}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => onChangeView('results')}>
                    {language === 'ar' ? 'عرض' : 'View'}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                {t.results.startScreening}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>{language === 'ar' ? 'أفضل المرشحين' : 'Top Candidates'}</CardTitle>
          </CardHeader>
          <CardContent>
            {topCandidates.length > 0 ? (
              <div className="space-y-4">
                {topCandidates.map((cand, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                        {cand.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-gray-100">{cand.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{cand.jobTitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{cand.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                {t.results.noCandidates}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
