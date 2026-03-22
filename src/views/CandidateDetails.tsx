import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, User, Briefcase, Award, CheckCircle2, AlertCircle, FileText, Download, Star, ThumbsUp, ThumbsDown, MessageSquare, Clock, Share2, Send, Users } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Textarea } from '../components/ui/Textarea';
import { Candidate, ViewState, Comment } from '../types';
import { cn } from '../lib/utils';
import { translations } from '../translations';

interface CandidateDetailsProps {
  candidate: Candidate | null;
  onChangeView: (view: ViewState) => void;
  onUpdateStatus: (id: string, status: 'shortlisted' | 'rejected') => void;
  onAddComment: (candidateId: string, text: string) => void;
  language: 'en' | 'ar';
}

const TEAM_MEMBERS = [
  { id: '1', name: 'Sarah Jenkins', role: 'Admin' },
  { id: '2', name: 'Michael Chen', role: 'HR' },
  { id: '3', name: 'Emily Davis', role: 'Hiring Manager' },
];

export function CandidateDetails({ candidate, onChangeView, onUpdateStatus, onAddComment, language }: CandidateDetailsProps) {
  const t = translations[language];
  const [newComment, setNewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'insights' | 'collaboration'>('insights');
  const [showMentions, setShowMentions] = useState(false);
  const [mentionFilter, setMentionFilter] = useState('');
  const [cursorPosition, setCursorPosition] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  if (!candidate) return null;

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setNewComment(value);
    
    const cursor = e.target.selectionStart;
    setCursorPosition(cursor);

    const textBeforeCursor = value.substring(0, cursor);
    const lastAtSymbol = textBeforeCursor.lastIndexOf('@');

    if (lastAtSymbol !== -1) {
      const textAfterAt = textBeforeCursor.substring(lastAtSymbol + 1);
      if (!textAfterAt.includes(' ')) {
        setShowMentions(true);
        setMentionFilter(textAfterAt.toLowerCase());
      } else {
        setShowMentions(false);
      }
    } else {
      setShowMentions(false);
    }
  };

  const insertMention = (memberName: string) => {
    const textBeforeCursor = newComment.substring(0, cursorPosition);
    const textAfterCursor = newComment.substring(cursorPosition);
    const lastAtSymbol = textBeforeCursor.lastIndexOf('@');
    
    const newText = textBeforeCursor.substring(0, lastAtSymbol) + `@${memberName} ` + textAfterCursor;
    setNewComment(newText);
    setShowMentions(false);
    
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const filteredMembers = TEAM_MEMBERS.filter(m => m.name.toLowerCase().includes(mentionFilter));

  const handleDownloadReport = () => {
    window.print();
  };

  const handleShareReport = () => {
    const dummyLink = `https://screenai.app/report/${candidate.id}`;
    navigator.clipboard.writeText(dummyLink);
    alert(`${language === 'ar' ? 'تم نسخ الرابط القابل للمشاركة:' : 'Shareable link copied to clipboard:'} ${dummyLink}`);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800';
    if (score >= 70) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800';
    return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800';
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    onAddComment(candidate.id, newComment);
    setNewComment('');
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => onChangeView('results')} className="rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
          <ArrowLeft className={cn("w-5 h-5", language === 'ar' && "rotate-180")} />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight flex items-center gap-3">
            {candidate.name}
            <Badge variant={candidate.score >= 85 ? 'success' : candidate.score >= 70 ? 'warning' : 'danger'} className="text-sm px-2 py-0.5">
              {candidate.score}% {language === 'ar' ? 'تطابق' : 'Match'}
            </Badge>
            {candidate.status === 'shortlisted' && (
              <Badge variant="success" className="text-sm px-2 py-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> {language === 'ar' ? 'تم الاختيار' : 'Shortlisted'}
              </Badge>
            )}
            {candidate.status === 'rejected' && (
              <Badge variant="danger" className="text-sm px-2 py-0.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {language === 'ar' ? 'مرفوض' : 'Rejected'}
              </Badge>
            )}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-1">
            <Briefcase className="w-4 h-4" /> {candidate.jobTitle}
          </p>
        </div>
        <div className={cn("flex items-center gap-3", language === 'ar' ? "mr-auto" : "ml-auto")}>
          <Button variant="outline" className="gap-2 text-gray-700 dark:text-gray-300" onClick={handleDownloadReport}>
            <Download className="w-4 h-4" /> {language === 'ar' ? 'تقرير' : 'Report'}
          </Button>
          <Button variant="outline" className="gap-2 text-gray-700 dark:text-gray-300" onClick={handleShareReport}>
            <Share2 className="w-4 h-4" /> {language === 'ar' ? 'مشاركة' : 'Share'}
          </Button>
          <div className="w-px h-6 bg-gray-200 dark:bg-gray-800 mx-1"></div>
          {candidate.status !== 'rejected' && (
            <Button 
              variant="outline" 
              className="gap-2 border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-900/20"
              onClick={() => onUpdateStatus(candidate.id, 'rejected')}
            >
              <ThumbsDown className="w-4 h-4" /> {language === 'ar' ? 'رفض' : 'Reject'}
            </Button>
          )}
          {candidate.status !== 'shortlisted' && (
            <Button 
              className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
              onClick={() => onUpdateStatus(candidate.id, 'shortlisted')}
            >
              <ThumbsUp className="w-4 h-4" /> {language === 'ar' ? 'اختيار' : 'Shortlist'}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: AI Insights & Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="flex border-b border-gray-200 dark:border-gray-800">
            <button
              className={cn("px-4 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'insights' ? "border-indigo-600 text-indigo-600 dark:text-indigo-400" : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300")}
              onClick={() => setActiveTab('insights')}
            >
              {language === 'ar' ? 'رؤى الذكاء الاصطناعي' : 'AI Insights'}
            </button>
            <button
              className={cn("px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2", activeTab === 'collaboration' ? "border-indigo-600 text-indigo-600 dark:text-indigo-400" : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300")}
              onClick={() => setActiveTab('collaboration')}
            >
              {language === 'ar' ? 'التعاون' : 'Collaboration'} <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">{candidate.comments?.length || 0}</Badge>
            </button>
          </div>

          {activeTab === 'insights' ? (
            <div className="space-y-6 animate-in fade-in duration-300">
              <Card className="border-none shadow-sm overflow-hidden">
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 border-b border-indigo-100 dark:border-indigo-800">
                  <h3 className="text-sm font-bold text-indigo-800 dark:text-indigo-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" /> {language === 'ar' ? 'ملخص تنفيذي للذكاء الاصطناعي' : 'AI Executive Summary'}
                  </h3>
                  <p className="text-indigo-900 dark:text-indigo-100 leading-relaxed text-lg font-medium">
                    "{candidate.summary}"
                  </p>
                </div>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> {language === 'ar' ? 'نقاط القوة الرئيسية' : 'Key Strengths'}
                      </h4>
                      <ul className="space-y-3">
                        {candidate.strengths.map((strength, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                            <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 mt-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <span className="leading-relaxed">{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" /> {language === 'ar' ? 'الفجوات المحددة' : 'Identified Gaps'}
                      </h4>
                      <ul className="space-y-3">
                        {candidate.gaps.map((gap, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                            <div className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center shrink-0 mt-0.5">
                              <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                            </div>
                            <span className="leading-relaxed">{gap}</span>
                          </li>
                        ))}
                        {candidate.gaps.length === 0 && (
                          <li className="text-gray-500 dark:text-gray-400 italic">{language === 'ar' ? 'لم يتم تحديد فجوات كبيرة.' : 'No significant gaps identified.'}</li>
                        )}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardContent className="p-6 space-y-8">
                  <section>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-indigo-500" /> {language === 'ar' ? 'تحليل الخبرة' : 'Experience Analysis'}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                      {candidate.experienceMatch}
                    </p>
                  </section>
                  
                  <section>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Award className="w-4 h-4 text-indigo-500" /> {language === 'ar' ? 'تقييم المهارات' : 'Skills Assessment'}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                      {candidate.skillsMatch}
                    </p>
                  </section>

                  <section>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-indigo-500" /> {language === 'ar' ? 'الملاءمة للصناعة' : 'Industry Fit'}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                      {candidate.industryMatch || (language === 'ar' ? "يظهر المرشح توافقاً قوياً مع مجال الصناعة المطلوب." : "Candidate shows strong alignment with the required industry domain.")}
                    </p>
                  </section>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in duration-300">
              <Card className="border-none shadow-sm h-[600px] flex flex-col">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" /> {language === 'ar' ? 'مناقشة الفريق' : 'Team Discussion'}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <Star className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                    <span className="text-sm text-gray-500 ml-2">4.0 {language === 'ar' ? 'متوسط' : 'Avg'}</span>
                  </div>
                </div>
                
                <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                  {candidate.comments && candidate.comments.length > 0 ? (
                    candidate.comments.map(comment => (
                      <div key={comment.id} className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-sm shrink-0">
                          {comment.author.name.charAt(0)}
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-baseline justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">{comment.author.name}</span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">{comment.author.role}</span>
                            </div>
                            <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(comment.timestamp).toLocaleDateString()}</span>
                          </div>
                          <div className={cn(
                            "text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-gray-100 dark:border-gray-800",
                            language === 'ar' ? "rounded-tr-none" : "rounded-tl-none"
                          )}>
                            {comment.text}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 space-y-2">
                      <MessageSquare className="w-8 h-8 opacity-20" />
                      <p className="text-sm">{language === 'ar' ? 'لا توجد تعليقات بعد. ابدأ المناقشة!' : 'No comments yet. Start the discussion!'}</p>
                    </div>
                  )}
                </CardContent>
                
                <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 rounded-b-xl">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-700 dark:text-emerald-300 font-bold text-sm shrink-0">
                      {language === 'ar' ? 'أنت' : 'You'}
                    </div>
                    <div className="flex-1 relative">
                      <Textarea 
                        ref={textareaRef}
                        placeholder={language === 'ar' ? 'أضف تعليقاً... استخدم @ للإشارة إلى أعضاء الفريق' : 'Add a comment... Use @ to mention team members'}
                        className="min-h-[80px] pb-10"
                        value={newComment}
                        onChange={handleCommentChange}
                      />
                      
                      {showMentions && filteredMembers.length > 0 && (
                        <div className="absolute bottom-full left-0 mb-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden z-50">
                          <div className="p-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800">
                            {language === 'ar' ? 'الإشارة إلى عضو في الفريق' : 'Mention a team member'}
                          </div>
                          <ul className="max-h-48 overflow-y-auto">
                            {filteredMembers.map(member => (
                              <li 
                                key={member.id}
                                className="px-4 py-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 cursor-pointer flex items-center gap-3 transition-colors"
                                onClick={() => insertMention(member.name)}
                              >
                                <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-xs shrink-0">
                                  {member.name.charAt(0)}
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{member.name}</span>
                                  <span className="text-xs text-gray-500 dark:text-gray-400">{member.role}</span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className={cn("absolute bottom-2 flex items-center gap-2", language === 'ar' ? "left-2" : "right-2")}>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 px-2 text-gray-500"
                          onClick={() => alert('Rating functionality would open a rating modal here.')}
                        >
                          <Star className="w-4 h-4 mr-1" /> {language === 'ar' ? 'تقييم' : 'Rate'}
                        </Button>
                        <Button size="sm" className="h-8" onClick={handleAddComment}>
                          <Send className="w-4 h-4 mr-1" /> {language === 'ar' ? 'نشر' : 'Post'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Right Column: Score Breakdown & CV */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-gray-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
            
            <CardContent className="p-6 relative z-10">
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-6">{language === 'ar' ? 'درجة التطابق الإجمالية' : 'Overall Match Score'}</h3>
              
              <div className="flex justify-center mb-8">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                    <circle 
                      cx="50" cy="50" r="45" fill="none" 
                      stroke={candidate.score >= 85 ? '#34d399' : candidate.score >= 70 ? '#fbbf24' : '#f87171'} 
                      strokeWidth="8" 
                      strokeDasharray={`${candidate.score * 2.83} 283`}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-light tracking-tighter">{candidate.score}</span>
                    <span className="text-xs text-gray-400 uppercase tracking-widest mt-1">/ 100</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{language === 'ar' ? 'تطابق المهارات' : 'Skills Match'}</span>
                    <span className="font-medium text-white">92%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div className="bg-indigo-400 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{language === 'ar' ? 'تطابق الخبرة' : 'Experience Match'}</span>
                    <span className="font-medium text-white">85%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div className="bg-indigo-400 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{language === 'ar' ? 'الملاءمة للصناعة' : 'Industry Fit'}</span>
                    <span className="font-medium text-white">78%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div className="bg-indigo-400 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-500" /> {language === 'ar' ? 'السيرة الذاتية الأصلية' : 'Original CV'}
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 bg-white dark:bg-gray-900 rounded-lg flex items-center justify-center shadow-sm shrink-0">
                    <FileText className="w-5 h-5 text-rose-500" />
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{candidate.name.replace(' ', '_')}_CV.pdf</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">1.2 MB • PDF Document</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="shrink-0 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                  onClick={() => alert(`${language === 'ar' ? 'جاري تحميل السيرة الذاتية لـ' : 'Downloading CV for'} ${candidate.name}...`)}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card className="border-none shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-500" /> {language === 'ar' ? 'سجل النشاط' : 'Activity Timeline'}
              </h3>
              <div className={cn(
                "space-y-4 relative before:absolute before:inset-0 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-gray-800 before:to-transparent",
                language === 'ar' ? "before:mr-2" : "before:ml-2"
              )}>
                {candidate.activities?.map((activity, index) => (
                  <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full border border-white dark:border-gray-900 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <div className="w-1.5 h-1.5 bg-indigo-600 dark:bg-indigo-400 rounded-full"></div>
                    </div>
                    <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-white dark:bg-gray-900 p-3 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">{activity.user.name}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{new Date(activity.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{activity.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
