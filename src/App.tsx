import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './views/Dashboard';
import { Screening } from './views/Screening';
import { Results } from './views/Results';
import { CandidateDetails } from './views/CandidateDetails';
import { Profiles } from './views/Profiles';
import { Settings } from './views/Settings';
import { Team } from './views/Team';
import { DesignSystem } from './views/DesignSystem';
import { ViewState, Candidate, JobProfile } from './types';
import { Moon, Sun } from 'lucide-react';
import { Button } from './components/ui/Button';
import { translations } from './translations';

// Initialize Gemini API
// We will initialize this inside handleAnalyze to ensure we use the latest key

// Mock data for profiles
const mockProfiles: JobProfile[] = [
  { id: '1', title: 'Senior Frontend Engineer', experience: 5, skills: ['React', 'TypeScript', 'Tailwind', 'Next.js'], industry: 'Technology' },
  { id: '2', title: 'Product Designer', experience: 3, skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'], industry: 'Design' },
  { id: '3', title: 'Marketing Manager', experience: 4, skills: ['SEO', 'Content Strategy', 'Analytics', 'Campaign Management'], industry: 'Marketing' },
];

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [profiles, setProfiles] = useState<JobProfile[]>(mockProfiles);
  const [selectedProfile, setSelectedProfile] = useState<JobProfile | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const handleSaveProfile = (profile: Omit<JobProfile, 'id'>) => {
    const newProfile: JobProfile = {
      ...profile,
      id: Math.random().toString(36).substr(2, 9)
    };
    setProfiles(prev => [newProfile, ...prev]);
    alert('Profile saved successfully!');
  };

  const handleAnalyze = async (files: File[], requirements: any) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      alert("Gemini API Key is missing. Please ensure it is configured in the environment.");
      return;
    }

    const ai = new GoogleGenAI({ apiKey });
    setIsAnalyzing(true);
    setCurrentView('results');

    try {
      // Process files in small batches to handle large numbers of CVs efficiently
      const BATCH_SIZE = 3; 
      for (let i = 0; i < files.length; i += BATCH_SIZE) {
        const batch = files.slice(i, i + BATCH_SIZE);
        
        await Promise.all(batch.map(async (file) => {
          try {
            const base64Data = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                const base64 = (reader.result as string).split(',')[1];
                resolve(base64);
              };
              reader.onerror = reject;
              reader.readAsDataURL(file);
            });

            const filePart = {
              inlineData: {
                data: base64Data,
                mimeType: file.type || (file.name.endsWith('.pdf') ? 'application/pdf' : 'text/plain'),
              },
            };

            const textPart = {
              text: `
                Analyze this CV against the following job requirements:
                Job Title: ${requirements.jobTitle}
                Experience Required: ${requirements.experience} years
                Skills Required: ${requirements.skills}
                Industry: ${requirements.industry}

                Please provide a detailed analysis of the candidate's fit for this role.
              `,
            };

            const response = await ai.models.generateContent({
              model: 'gemini-3-flash-preview',
              contents: { parts: [filePart, textPart] },
              config: {
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Candidate's full name" },
                    score: { type: Type.INTEGER, description: "Match score from 0 to 100" },
                    experience_match: { type: Type.STRING, description: "Analysis of experience match" },
                    skills_match: { type: Type.STRING, description: "Analysis of skills match" },
                    industry_match: { type: Type.STRING, description: "Analysis of industry fit" },
                    strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "2-3 key strengths" },
                    gaps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "1-2 identified gaps" },
                    summary: { type: Type.STRING, description: "2 line executive summary" },
                    actual_experience_years: { type: Type.INTEGER, description: "Candidate's actual total years of experience" },
                    actual_skills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of candidate's actual skills" }
                  },
                  required: ["name", "score", "experience_match", "skills_match", "industry_match", "strengths", "gaps", "summary", "actual_experience_years", "actual_skills"]
                }
              }
            });

            let result;
            try {
              const text = response.text || '{}';
              const cleanedText = text.replace(/```json\n?|```/g, '').trim();
              result = JSON.parse(cleanedText);
            } catch (e) {
              console.error("Failed to parse AI response for file:", file.name, e);
              return; 
            }

            const candidate: Candidate = {
              id: Math.random().toString(36).substr(2, 9),
              name: result.name || file.name.replace('.txt', '').replace('.pdf', ''),
              jobTitle: requirements.jobTitle,
              score: result.score || 0,
              strengths: result.strengths || [],
              gaps: result.gaps || [],
              summary: result.summary || 'Candidate profile analyzed successfully.',
              experienceMatch: result.experience_match || 'Experience analysis completed.',
              skillsMatch: result.skills_match || 'Skills analysis completed.',
              industryMatch: result.industry_match || 'Industry analysis completed.',
              status: 'pending',
              experience: result.actual_experience_years || 0,
              skills: result.actual_skills || [],
              industry: requirements.industry,
              addedAt: new Date().toISOString(),
              comments: [],
              activities: [{
                id: Math.random().toString(36).substr(2, 9),
                user: { name: 'AI System', avatar: '' },
                action: 'Analyzed CV and generated score',
                timestamp: new Date().toISOString()
              }]
            };

            setCandidates(prev => {
              const updated = [candidate, ...prev];
              updated.sort((a, b) => b.score - a.score);
              updated.forEach(c => c.isTopMatch = false);
              if (updated.length > 0) {
                updated[0].isTopMatch = true;
                if (updated.length > 1 && updated[1].score >= 85) {
                  updated[1].isTopMatch = true;
                }
              }
              return [...updated];
            });
          } catch (fileError) {
            console.error(`Error analyzing file ${file.name}:`, fileError);
          }
        }));
      }
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Failed to analyze candidates. Please try again.");
    } finally {
      setIsAnalyzing(false);
      setSelectedProfile(null);
    }
  };

  const handleUpdateStatus = (id: string, status: 'shortlisted' | 'rejected') => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        const newActivity = {
          id: Math.random().toString(36).substr(2, 9),
          user: { name: 'HR Manager', avatar: '' },
          action: `Changed status to ${status}`,
          timestamp: new Date().toISOString()
        };
        return { 
          ...c, 
          status, 
          activities: [newActivity, ...(c.activities || [])] 
        };
      }
      return c;
    }));
  };

  const handleAddComment = (candidateId: string, text: string) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === candidateId) {
        const newComment = {
          id: Math.random().toString(36).substr(2, 9),
          author: { name: 'HR Manager', role: 'Admin' },
          text,
          timestamp: new Date().toISOString()
        };
        const newActivity = {
          id: Math.random().toString(36).substr(2, 9),
          user: { name: 'HR Manager', avatar: '' },
          action: 'Added a comment',
          timestamp: new Date().toISOString()
        };
        return { 
          ...c, 
          comments: [...(c.comments || []), newComment],
          activities: [newActivity, ...(c.activities || [])]
        };
      }
      return c;
    }));
  };

  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId) || null;

  const t = translations[language];

  return (
    <div className="flex min-h-screen bg-[#F9FAFB] dark:bg-gray-950 font-sans text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} language={language} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-end px-6 sticky top-0 z-10">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {currentView === 'dashboard' && <Dashboard onChangeView={setCurrentView} candidates={candidates} language={language} />}
            {currentView === 'screening' && (
              <Screening 
                onChangeView={setCurrentView} 
                onAnalyze={handleAnalyze} 
                isAnalyzing={isAnalyzing} 
                selectedProfile={selectedProfile}
                onSaveProfile={handleSaveProfile}
                language={language}
              />
            )}
            {currentView === 'results' && (
              <Results 
                candidates={candidates} 
                onChangeView={setCurrentView} 
                onSelectCandidate={setSelectedCandidateId} 
                onUpdateStatus={handleUpdateStatus} 
                language={language}
                isAnalyzing={isAnalyzing}
              />
            )}
            {currentView === 'candidate-details' && (
              <CandidateDetails 
                candidate={selectedCandidate} 
                onChangeView={setCurrentView} 
                onUpdateStatus={handleUpdateStatus}
                onAddComment={handleAddComment}
                language={language}
              />
            )}
            {currentView === 'profiles' && (
              <Profiles 
                profiles={profiles} 
                onChangeView={setCurrentView} 
                onSelectProfile={setSelectedProfile}
                language={language}
              />
            )}
            {currentView === 'settings' && (
              <Settings 
                onChangeView={setCurrentView} 
                darkMode={darkMode} 
                onToggleDarkMode={setDarkMode} 
                language={language}
                onLanguageChange={setLanguage}
              />
            )}
            {currentView === 'team' && <Team onChangeView={setCurrentView} language={language} />}
            {currentView === 'design-system' && <DesignSystem onChangeView={setCurrentView} language={language} />}
          </div>
        </div>
      </main>
    </div>
  );
}
