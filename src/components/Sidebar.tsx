'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Fingerprint, 
  Sparkles, 
  Map, 
  Mic, 
  ShieldAlert, 
  ShieldCheck, 
  Building2,
  Briefcase,
  Users,
  GraduationCap,
  Heart
} from 'lucide-react';
import { useJeevanState, getSimulatedCitizen, UserRole } from '@/lib/db';

const PERSONAS: { id: string; label: string }[] = [
  { id: 'ramesh-kumar', label: 'Ramesh (Migrant)' },
  { id: 'sunita-devi', label: 'Sunita (Student)' },
  { id: 'rahim-ansari', label: 'Rahim (Farmer)' },
  { id: 'meera-patel', label: 'Meera (Artisan)' }
];

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

const ROLES: { id: UserRole; name: string; icon: any }[] = [
  { id: 'government', name: 'Officer', icon: Building2 },
  { id: 'ngo', name: 'NGO', icon: UsersIcon },
  { id: 'employer', name: 'Employer', icon: Briefcase },
  { id: 'citizen', name: 'Citizen', icon: Fingerprint },
  { id: 'school', name: 'School', icon: GraduationCap },
  { id: 'healthcare', name: 'Clinic', icon: Heart }
];


export default function Sidebar() {
  const pathname = usePathname();
  const { activeId, selectCitizen, activeInterventions, role, login } = useJeevanState();

  const activeCitizen = getSimulatedCitizen(activeId, activeInterventions);
  const isIntervened = activeInterventions.length > 0;

  const menuItems = [
    { name: 'Intelligence Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ...(role !== 'citizen' ? [{ name: 'Citizen Directory', path: '/profile', icon: Fingerprint }] : []),
    { name: 'FuturePath AI™', path: '/future-path', icon: Sparkles, highlight: true },
    ...(role !== 'citizen' ? [{ name: 'District Risk Map', path: '/map', icon: Map }] : []),
    { name: 'AI Voice Companion', path: '/voice', icon: Mic },
  ];

  return (
    <aside className="w-72 bg-brand-navy border-r border-brand-border flex flex-col h-screen fixed left-0 top-0 z-30 overflow-y-auto">
      
      {/* Title Header */}
      <div className="p-6 border-b border-brand-border flex flex-col gap-1.5 shrink-0 bg-brand-navy sticky top-0 z-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-indigo via-indigo-500 to-brand-teal flex items-center justify-center shadow-lg">
            <span className="font-extrabold text-white text-base tracking-tighter">J</span>
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-wider text-slate-100 flex items-center gap-1.5">
              Jeevan<span className="text-brand-teal">OS</span>
            </h1>
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block -mt-1">
              National Social Infra
            </span>
          </div>
        </Link>
      </div>

      {/* V3 SIMULATION COMMAND CARD */}
      <div className="p-4 border-b border-brand-border bg-slate-950/20 space-y-3 shrink-0">
        
        {/* Toggles: Active Persona */}
        <div className="space-y-1.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono font-bold block px-1">
            Simulated Citizen Persona
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {PERSONAS.map(p => {
              const isSelected = activeId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => selectCitizen(p.id)}
                  className={`py-1.5 px-2 rounded-lg text-[9px] font-bold border transition-colors truncate ${
                    isSelected 
                      ? 'bg-brand-indigo/15 border-brand-indigo/40 text-slate-100'
                      : 'bg-slate-950/40 border-slate-900 text-slate-450 hover:text-slate-200'
                  }`}
                  title={p.label}
                >
                  {p.label.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggles: Active Admin Role */}
        <div className="space-y-1.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono font-bold block px-1">
            Simulated User Role
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {ROLES.map(r => {
              const isSelected = role === r.id;
              const RoleIcon = r.icon;
              return (
                <button
                  key={r.id}
                  onClick={() => login(r.id)}
                  className={`py-1.5 px-2 rounded-lg text-[9px] font-bold border transition-colors flex items-center justify-center gap-1 ${
                    isSelected 
                      ? 'bg-brand-teal/15 border-brand-teal/40 text-slate-100'
                      : 'bg-slate-950/40 border-slate-900 text-slate-450 hover:text-slate-200'
                  }`}
                >
                  <RoleIcon className="w-3 h-3 shrink-0" />
                  <span>{r.name}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                isActive 
                  ? 'bg-slate-800/60 text-slate-100 border-l-2 border-brand-indigo font-medium shadow-md shadow-indigo-500/5'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${
                isActive ? 'text-brand-indigo' : 'text-slate-400 group-hover:text-slate-200'
              } ${item.highlight && !isActive ? 'animate-pulse text-brand-teal' : ''}`} />
              
              <span className="text-sm">{item.name}</span>

              {item.highlight && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-teal"></span>
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Active Persona Status summary card */}
      <div className="p-4 bg-slate-950/40 shrink-0">
        <div className="p-4 rounded-xl border border-brand-border bg-slate-950/80 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500">
              Demo Target Status
            </span>
            <span className="flex h-1.5 w-1.5 relative">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isIntervened ? 'bg-brand-emerald' : 'bg-amber-500'
              }`}></span>
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                isIntervened ? 'bg-brand-emerald' : 'bg-amber-500'
              }`}></span>
            </span>
          </div>
          
          <h3 className="font-bold text-xs text-slate-100 truncate">{activeCitizen.name}</h3>
          <p className="text-[10px] text-slate-400 mb-3 truncate">{activeCitizen.currentJob || 'Unemployed'}</p>
          
          <div className={`p-2 rounded-lg flex items-center gap-2 text-[10px] border ${
            isIntervened 
              ? 'bg-brand-emerald/10 border-brand-emerald/20 text-brand-emerald' 
              : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
          }`}>
            {isIntervened ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="font-medium truncate">Intervened ({activeInterventions.length})</span>
              </>
            ) : (
              <>
                <ShieldAlert className="w-3.5 h-3.5 shrink-0 animate-bounce" />
                <span className="font-medium truncate">High Risk ({activeCitizen.riskScore}%)</span>
              </>
            )}
          </div>
          
          <Link 
            href="/future-path" 
            className="mt-2.5 block text-center text-[10px] font-medium text-brand-indigo hover:text-indigo-400 hover:underline transition-colors"
          >
            Open Simulator Console
          </Link>
        </div>
      </div>

      {/* Footer system details */}
      <div className="px-6 py-4 border-t border-brand-border flex items-center justify-between text-[9px] font-mono text-slate-500 shrink-0">
        <div className="flex items-center gap-1">
          <span className="h-1 w-1 rounded-full bg-brand-emerald"></span>
          <span>GEMINI SECURE</span>
        </div>
        <span>TUNNEL OK</span>
      </div>
    </aside>
  );
}
