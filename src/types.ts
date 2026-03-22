export interface JobProfile {
  id: string;
  title: string;
  experience: number;
  skills: string[];
  industry: string;
}

export interface Comment {
  id: string;
  author: {
    name: string;
    avatar?: string;
    role: string;
  };
  text: string;
  timestamp: string;
  replies?: Comment[];
}

export interface Activity {
  id: string;
  user: {
    name: string;
    avatar?: string;
  };
  action: string;
  timestamp: string;
}

export interface Candidate {
  id: string;
  name: string;
  jobTitle: string;
  score: number;
  strengths: string[];
  gaps: string[];
  summary: string;
  experienceMatch: string;
  skillsMatch: string;
  industryMatch: string;
  status: 'pending' | 'shortlisted' | 'rejected';
  rating?: number;
  comments?: Comment[];
  activities?: Activity[];
  isTopMatch?: boolean;
  experience?: number;
  skills?: string[];
  industry?: string;
  addedAt?: string;
}

export type ViewState = 'dashboard' | 'screening' | 'results' | 'profiles' | 'candidate-details' | 'settings' | 'team' | 'design-system';
