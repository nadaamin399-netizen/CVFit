import React, { useState, useMemo } from 'react';
import { Search, Filter, Star, CheckCircle2, AlertCircle, ChevronRight, User, Briefcase, Award, SlidersHorizontal, Download, Share2, Users } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Candidate, ViewState } from '../types';
import { cn } from '../lib/utils';
import { translations } from '../translations';

interface ResultsProps {
  candidates: Candidate[];
  onChangeView: (view: ViewState) => void;
  onSelectCandidate: (id: string) => void;
  onUpdateStatus: (id: string, status: 'shortlisted' | 'rejected') => void;
  language: 'en' | 'ar';
  isAnalyzing?: boolean;
}

export function Results({ candidates, onChangeView, onSelectCandidate, onUpdateStatus, language, isAnalyzing }: ResultsProps) {
  const t = translations[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'name' | 'recent'>('score');
  const [showFilters, setShowFilters] = useState(false);
  const [minScore, setMinScore] = useState(0);
  const [minExperience, setMinExperience] = useState(0);
  
  const filteredCandidates = useMemo(() => {
    return candidates
      .filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.jobTitle.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesScore = c.score >= minScore;
        const matchesExp = (c.experience || 0) >= minExperience;
        return matchesSearch && matchesScore && matchesExp;
      })
      .sort((a, b) => {
        if (sortBy === 'score') return b.score - a.score;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'recent') return new Date(b.addedAt || 0).getTime() - new Date(a.addedAt || 0).getTime();
        return 0;
      });
  }, [candidates, searchQuery, sortBy, minScore, minExperience]);

  const topMatches = useMemo(() => {
    return [...candidates].sort((a, b) => b.score - a.score).slice(0, 3);
  }, [candidates]);

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800';
    if (score >= 70) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800';
    return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800';
  };

  const handleDownloadReport = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.print();
  };

  const handleShareReport = (e: React.MouseEvent, candidateId: string) => {
    e.stopPropagation();
    const dummyLink = `https://screenai.app/report/${candidateId}`;
    navigator.clipboard.writeText(dummyLink);
    alert(`${language === 'ar' ? 'تم نسخ الرابط القابل للمشاركة:' : 'Shareable link copied to clipboard:'} ${dummyLink}`);
  };

  if (candidates.length === 0 && !isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
          <Users className="w-10 h-10 text-gray-400 dark:text-gray-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {t.results.noCandidates}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-md mb-6">
          {language === 'ar' 
            ? 'ابدأ عملية فحص جديدة لتحليل السير الذاتية ورؤية النتائج هنا.'
            : 'Start a new screening process to analyze CVs and see results here.'}
        </p>
        <Button onClick={() => onChangeView('screening')} className="bg-indigo-600 hover:bg-indigo-700 text-white">
          {t.results.startScreening}
        </Button>
      </div>
    );
  }

  if (candidates.length === 0 && isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {language === 'ar' ? 'جاري تحليل السير الذاتية...' : 'Analyzing CVs...'}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
          {language === 'ar' 
            ? 'يرجى الانتظار بينما يقوم الذكاء الاصطناعي بتقييم المرشحين.'
            : 'Please wait while AI evaluates the candidates.'}
        </p>
      </div>
    );
  }

  return (
    <div className="flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Main Content */}
      <div className="flex-1 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
                {language === 'ar' ? 'نتائج الفحص' : 'Screening Results'}
              </h1>
              {isAnalyzing && (
                <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-bold animate-pulse">
                  <div className="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full animate-bounce"></div>
                  {language === 'ar' ? 'جاري التحليل...' : 'Analyzing...'}
                </div>
              )}
            </div>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              {language === 'ar' 
                ? `تم العثور على ${filteredCandidates.length} مرشحين يطابقون معاييرك.`
                : `Found ${filteredCandidates.length} candidates matching your criteria.`}
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400", language === 'ar' ? "right-3" : "left-3")} />
              <input
                type="text"
                placeholder={language === 'ar' ? 'البحث عن مرشحين...' : 'Search candidates...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "w-full py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm shadow-sm",
                  language === 'ar' ? "pr-9 pl-4" : "pl-9 pr-4"
                )}
              />
            </div>
            <Button variant="outline" size="icon" onClick={() => setShowFilters(!showFilters)} className={cn(showFilters && "bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400 dark:border-indigo-800")}>
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'score' | 'name' | 'recent')}
                className={cn(
                  "appearance-none bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl py-2 text-sm font-medium text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none shadow-sm cursor-pointer",
                  language === 'ar' ? "pr-4 pl-10" : "pl-4 pr-10"
                )}
              >
                <option value="score">{language === 'ar' ? 'أعلى درجة' : 'Highest Score'}</option>
                <option value="name">{language === 'ar' ? 'الاسم (أ-ي)' : 'Name (A-Z)'}</option>
                <option value="recent">{language === 'ar' ? 'أضيف مؤخراً' : 'Recently Added'}</option>
              </select>
              <Filter className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none", language === 'ar' ? "left-3" : "right-3")} />
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        {searchQuery === '' && minScore === 0 && minExperience === 0 && topMatches.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 fill-current" /> {language === 'ar' ? 'موصى به لك' : 'Recommended for You'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topMatches.map(candidate => (
                <div key={`rec-${candidate.id}`} className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors" onClick={() => { onSelectCandidate(candidate.id); onChangeView('candidate-details'); }}>
                  <div className="w-10 h-10 rounded-full bg-indigo-200 dark:bg-indigo-800 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold">
                    {candidate.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 truncate">{candidate.name}</h4>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                      {candidate.score}% {language === 'ar' ? 'تطابق' : 'Match'}
                    </p>
                  </div>
                  <ChevronRight className={cn("w-4 h-4 text-indigo-400", language === 'ar' && "rotate-180")} />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCandidates.map((candidate, index) => (
            <Card 
              key={candidate.id} 
              className={cn(
                "border-none shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden flex flex-col h-full",
                candidate.isTopMatch ? "ring-2 ring-indigo-500 dark:ring-indigo-400" : ""
              )}
            >
              {candidate.isTopMatch && (
                <div className={cn(
                  "absolute top-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 shadow-sm flex items-center gap-1 z-10",
                  language === 'ar' ? "left-0 rounded-br-lg" : "right-0 rounded-bl-lg"
                )}>
                  <Star className="w-3 h-3 fill-current" /> {language === 'ar' ? 'أفضل تطابق' : 'Top Match'}
                </div>
              )}
              
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold text-lg shadow-sm border border-gray-200 dark:border-gray-700">
                      {candidate.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{candidate.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{candidate.jobTitle}</p>
                    </div>
                  </div>
                  <div className={cn("flex flex-col items-center justify-center w-14 h-14 rounded-full border-2 shadow-sm", getScoreColor(candidate.score))}>
                    <span className="text-lg font-bold leading-none">{candidate.score}</span>
                    <span className="text-[10px] font-medium uppercase opacity-80 mt-0.5">{language === 'ar' ? 'الدرجة' : 'Score'}</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-gray-100 dark:border-gray-800 mb-4 text-sm text-gray-600 dark:text-gray-300 line-clamp-2 italic">
                  "{candidate.summary}"
                </div>

                <div className="space-y-4 flex-1">
                  <div>
                    <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> {language === 'ar' ? 'نقاط القوة' : 'Strengths'}
                    </h4>
                    <ul className="space-y-1.5">
                      {candidate.strengths.slice(0, 2).map((s, i) => (
                        <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                          <span className="line-clamp-1">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {candidate.gaps.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {language === 'ar' ? 'الفجوات' : 'Gaps'}
                      </h4>
                      <ul className="space-y-1.5">
                        {candidate.gaps.slice(0, 1).map((g, i) => (
                          <li key={i} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0"></span>
                            <span className="line-clamp-1">{g}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex gap-2">
                  <Button 
                    className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:hover:bg-indigo-900/50 dark:text-indigo-300 shadow-none border-none"
                    onClick={() => {
                      onSelectCandidate(candidate.id);
                      onChangeView('candidate-details');
                    }}
                  >
                    {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                  </Button>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-indigo-600" onClick={handleDownloadReport}>
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-indigo-600" onClick={(e) => handleShareReport(e, candidate.id)}>
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Filter Sidebar */}
      {showFilters && (
        <div className={cn(
          "w-64 shrink-0 space-y-6 animate-in duration-300",
          language === 'ar' ? "slide-in-from-left-4" : "slide-in-from-right-4"
        )}>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 sticky top-24 shadow-sm">
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4" /> {language === 'ar' ? 'الفلاتر' : 'Filters'}
            </h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label className="font-medium text-gray-700 dark:text-gray-300">{language === 'ar' ? 'أقل درجة' : 'Min Score'}</label>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">{minScore}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={minScore} 
                  onChange={(e) => setMinScore(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label className="font-medium text-gray-700 dark:text-gray-300">{language === 'ar' ? 'أقل خبرة' : 'Min Experience'}</label>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">{minExperience}{language === 'ar' ? 'س' : 'y'}</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="15" 
                  value={minExperience} 
                  onChange={(e) => setMinExperience(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-indigo-600"
                />
              </div>

              <Button variant="outline" className="w-full" onClick={() => { setMinScore(0); setMinExperience(0); }}>
                {language === 'ar' ? 'إعادة تعيين الفلاتر' : 'Reset Filters'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
