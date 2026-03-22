import React, { useState } from 'react';
import { Users, Mail, Shield, Trash2, Plus, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { ViewState } from '../types';
import { translations } from '../translations';
import { cn } from '../lib/utils';

interface TeamProps {
  onChangeView: (view: ViewState) => void;
  language: 'en' | 'ar';
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'HR' | 'Hiring Manager';
  status: 'active' | 'pending';
}

export function Team({ onChangeView, language }: TeamProps) {
  const t = translations[language];
  const [members, setMembers] = useState<TeamMember[]>([
    { id: '1', name: 'Sarah Jenkins', email: 'sarah@company.com', role: 'Admin', status: 'active' },
    { id: '2', name: 'Michael Chen', email: 'michael@company.com', role: 'HR', status: 'active' },
    { id: '3', name: 'Emily Davis', email: 'emily@company.com', role: 'Hiring Manager', status: 'pending' },
  ]);

  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Admin' | 'HR' | 'Hiring Manager'>('Hiring Manager');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    const newMember: TeamMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      role: inviteRole,
      status: 'pending'
    };

    setMembers([...members, newMember]);
    setInviteEmail('');
  };

  const handleRemove = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">{t.team.title}</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{t.team.subtitle}</p>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-indigo-500" /> {t.team.inviteTitle}
          </CardTitle>
          <CardDescription>{t.team.inviteDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleInvite} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input 
                placeholder="email@company.com" 
                type="email" 
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
              />
            </div>
            <div className="w-full sm:w-48">
              <select 
                className="w-full h-10 px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm shadow-sm"
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as any)}
              >
                <option value="Admin">{language === 'ar' ? 'مسؤول' : 'Admin'}</option>
                <option value="HR">{language === 'ar' ? 'الموارد البشرية' : 'HR'}</option>
                <option value="Hiring Manager">{language === 'ar' ? 'مدير التوظيف' : 'Hiring Manager'}</option>
              </select>
            </div>
            <Button type="submit" className="w-full sm:w-auto">
              <Plus className={cn("w-4 h-4", language === 'ar' ? "ml-2" : "mr-2")} /> {t.team.sendInvite}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-500" /> {t.team.activeMembers}
          </CardTitle>
          <CardDescription>{t.team.membersDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-sm">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                      {member.name}
                      {member.status === 'pending' && (
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{language === 'ar' ? 'قيد الانتظار' : 'Pending'}</Badge>
                      )}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-900 px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-700">
                    <Shield className="w-3.5 h-3.5" /> {
                      member.role === 'Admin' ? (language === 'ar' ? 'مسؤول' : 'Admin') :
                      member.role === 'HR' ? (language === 'ar' ? 'الموارد البشرية' : 'HR') :
                      (language === 'ar' ? 'مدير التوظيف' : 'Hiring Manager')
                    }
                  </div>
                  <Button variant="ghost" size="icon" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20" onClick={() => handleRemove(member.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
