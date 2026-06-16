'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Layers, 
  Coins, 
  Briefcase, 
  ShieldAlert, 
  Activity, 
  TrendingUp, 
  Search,
  Bell,
  ArrowRight,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  GraduationCap,
  Heart,
  Plus,
  Filter,
  CheckCircle,
  Clock,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  getDashboardSummary, 
  useJeevanState, 
  getSimulatedCitizen, 
  getJobs, 
  getSchemes, 
  getCitizensList 
} from '@/lib/db';

// Color definitions for Recharts
const COLORS = {
  indigo: '#6366f1',
  teal: '#0ea5e9',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
  slate: '#64748b'
};

const PIE_COLORS = [COLORS.emerald, COLORS.indigo, COLORS.teal, COLORS.amber, COLORS.rose];

// ==========================================
// MOCK DATA FOR CHARTS
// ==========================================
const EMPLOYMENT_DATA = [
  { name: 'Employed', value: 3450 },
  { name: 'Underemployed', value: 4120 },
  { name: 'Unemployed', value: 1830 },
  { name: 'Self-Employed', value: 600 }
];

const HEALTH_DATA = [
  { name: 'Good Health', value: 6800 },
  { name: 'Poor/Chronic', value: 2400 },
  { name: 'Critical Care', value: 800 }
];

const EDUCATION_DATA = [
  { name: 'No Formal', count: 1200 },
  { name: 'Primary', count: 3500 },
  { name: 'Secondary', count: 3200 },
  { name: 'Sr Secondary', count: 1500 },
  { name: 'Vocational', count: 400 },
  { name: 'Graduate', count: 200 }
];

const RISK_TREND_DATA = [
  { month: 'Jan', Financial: 82, Employment: 75, Health: 60 },
  { month: 'Feb', Financial: 80, Employment: 78, Health: 62 },
  { month: 'Mar', Financial: 85, Employment: 72, Health: 58 },
  { month: 'Apr', Financial: 78, Employment: 68, Health: 55 },
  { month: 'May', Financial: 72, Employment: 64, Health: 50 },
  { month: 'Jun', Financial: 68, Employment: 58, Health: 48 }
];

const RECRUITMENT_STATS = [
  { category: 'Construction', matches: 340 },
  { category: 'Logistics', matches: 280 },
  { category: 'Textiles', matches: 190 },
  { category: 'Services', matches: 210 }
];

const CRISIS_CASES = [
  { id: 'sunita-devi', name: 'Sunita Devi', age: 19, role: 'Student', location: 'Darbhanga, Bihar', riskType: 'School Dropout', score: 85, reason: 'Household income threshold drop combined with cultural marriage customs. High academic potential matches scholarship criteria.' },
  { id: 'rahim-ansari', name: 'Rahim Ansari', age: 41, role: 'Farmer', location: 'Bahraich, UP', riskType: 'Financial Distress', score: 85, reason: 'Monsoon delays causing critical crop yield collapse. Debt exposure to high-interest local money lenders.' },
  { id: 'ramesh-kumar', name: 'Ramesh Kumar', age: 32, role: 'Construction Worker', location: 'Gaya/Delhi', riskType: 'Employment Risk', score: 82, reason: 'Seasonal construction contract volatility with zero digital work verification records. Subject to extreme daily-wage variations.' },
  { id: 'meera-patel', name: 'Meera Patel', age: 28, role: 'Garment Stitcher', location: 'Ahmedabad, Gujarat', riskType: 'Market Access Gap', score: 60, reason: 'Embroidery supplier chains restricted to middleman trader networks. Artisan loses 90% of final retail margins.' }
];

export default function Dashboard() {
  const { role, organization, activeId, activeInterventions, selectCitizen } = useJeevanState();
  const activeCitizen = getSimulatedCitizen(activeId, activeInterventions);

  // Router for nav triggers
  const router = useRouter();

  const summary = getDashboardSummary();
  const counterCitizens = summary.totalCitizens;
  const counterBenefits = summary.benefitsUnlocked;
  const counterJobs = summary.jobsMatched;

  const kpis = [
    { name: 'Citizens Onboarded', value: counterCitizens.toLocaleString(), sub: '+1,240 this month', icon: Users, color: 'text-brand-indigo', bg: 'bg-brand-indigo/10' },
    { name: 'Benefits Unlocked', value: `₹${(counterBenefits / 10000000).toFixed(2)} Cr`, sub: 'Direct welfare payout', icon: Coins, color: 'text-brand-teal', bg: 'bg-brand-teal/10' },
    { name: 'Jobs Matched', value: counterJobs.toLocaleString(), sub: 'Verified employment contracts', icon: Briefcase, color: 'text-brand-emerald', bg: 'bg-brand-emerald/10' },
    { name: 'Families Assisted', value: summary.totalFamilies.toLocaleString(), sub: 'Digital twins mapped', icon: Layers, color: 'text-slate-300', bg: 'bg-slate-800/40' },
    { name: 'Active Interventions', value: summary.activeInterventions.toString(), sub: 'Ongoing safety programs', icon: Activity, color: 'text-brand-cyan', bg: 'bg-cyan-500/10' },
    { name: 'High Risk Cases', value: summary.highRiskCases.toString(), sub: 'Vulnerability alerts', icon: ShieldAlert, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  const handleSelectVulnerable = (id: string) => {
    selectCitizen(id);
    router.push('/profile');
  };

  // 1. CITIZEN DASHBOARD EXPERIENCE
  const renderCitizenDashboard = () => {
    const matchedJobs = getJobs(activeCitizen.skills);
    const matchedSchemes = getSchemes(activeCitizen);

    return (
      <div className="space-y-8 animate-fade-in">
        {/* Welcome Banner */}
        <div className="p-6 rounded-2xl border border-brand-indigo/35 bg-gradient-to-r from-brand-indigo/15 to-brand-teal/5 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-indigo/5 blur-3xl pointer-events-none"></div>
          <div>
            <span className="text-[10px] font-mono text-brand-indigo font-bold uppercase tracking-widest block mb-1">Welcome Citizen Holder</span>
            <h2 className="text-2xl font-bold text-slate-100">Welcome Back, {activeCitizen.name}!</h2>
            <p className="text-xs text-slate-400 mt-1">Your Trust Passport is verified. Access your matches and welfare benefits below.</p>
          </div>
          <Link 
            href="/future-path" 
            className="px-4.5 py-2.5 bg-brand-indigo hover:bg-indigo-700 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow-md shrink-0 flex items-center gap-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 fill-white" />
            Launch FuturePath AI™ Simulator
          </Link>
        </div>

        {/* DNA & Passport layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Circular Gauges */}
          <div className="lg:col-span-2 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-6">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-brand-border pb-3">My Credentials Index</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {/* Gauge 1 */}
              <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/40">
                <span className="text-[18px] font-mono font-extrabold text-brand-emerald">{activeCitizen.trustIndex}%</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block mt-1">Trust Score</span>
              </div>
              {/* Gauge 2 */}
              <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/40">
                <span className="text-[18px] font-mono font-extrabold text-brand-teal">{activeCitizen.reliabilityScore}%</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block mt-1">Reliability</span>
              </div>
              {/* Gauge 3 */}
              <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/40">
                <span className="text-[18px] font-mono font-extrabold text-brand-indigo">{activeCitizen.opportunityScore}%</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block mt-1">Opportunities</span>
              </div>
              {/* Gauge 4 */}
              <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/40">
                <span className={`text-[18px] font-mono font-extrabold ${activeCitizen.riskScore >= 70 ? 'text-rose-500' : 'text-brand-emerald'}`}>{activeCitizen.riskScore}%</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold block mt-1">Risk Index</span>
              </div>
            </div>

            {/* Document status summary */}
            <div className="space-y-3">
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold font-mono">My Documents checklist</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(activeCitizen.dna.documentationStatus).map(([doc, val]) => (
                  <div key={doc} className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-center text-xs">
                    <span className="text-slate-450 block truncate mb-1">{doc}</span>
                    <span className={`font-mono font-bold text-[10px] uppercase ${
                      val === 'Verified' ? 'text-brand-emerald' : 'text-amber-400'
                    }`}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Simple Passport preview */}
          <div className="p-6 rounded-2xl border border-brand-border bg-gradient-to-b from-[#0b1430] to-[#040814] glass-panel flex flex-col justify-between aspect-[3/4.5] shadow-lg">
            <div className="flex justify-between items-start border-b border-brand-border pb-3">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">Pass ID: JOS-{activeCitizen.id.substring(0, 5).toUpperCase()}</span>
              <span className="text-[9px] font-mono text-brand-emerald font-bold uppercase">reliability {activeCitizen.reliabilityScore}%</span>
            </div>

            <div className="my-4 space-y-3">
              <div>
                <h3 className="font-bold text-sm text-slate-200">{activeCitizen.name}</h3>
                <p className="text-[10px] text-slate-500 font-mono">{activeCitizen.currentJob || 'Unassigned Worker'}</p>
                <p className="text-[8px] text-slate-500 font-mono mt-0.5">{activeCitizen.originLocation}</p>
              </div>

              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-900 space-y-1 text-xs">
                <div className="flex justify-between font-mono text-[9px] text-slate-400">
                  <span>Economic Stability</span>
                  <span className="font-bold text-brand-emerald">{activeCitizen.economicStability}%</span>
                </div>
                <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-brand-emerald h-full" style={{ width: `${activeCitizen.economicStability}%` }}></div>
                </div>
              </div>
            </div>

            <Link 
              href="/profile" 
              className="py-2.5 text-center bg-slate-900 border border-brand-border hover:border-slate-500 rounded-xl text-xs font-semibold text-slate-250 transition-colors flex items-center justify-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              Open Trust Passport File
            </Link>
          </div>
        </div>

        {/* Matched jobs/schemes cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Matched Jobs */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-brand-border pb-3 flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-brand-emerald" /> Recommended Career Opportunities</h3>
            <div className="space-y-3">
              {matchedJobs.slice(0, 2).map((job) => (
                <div key={job.id} className="p-4 rounded-xl border border-slate-900 bg-slate-950/40 text-xs flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-200">{job.title}</h4>
                    <span className="font-mono text-brand-emerald font-bold">{job.salary}</span>
                  </div>
                  <p className="text-slate-400">{job.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Matched Schemes */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-brand-border pb-3 flex items-center gap-1.5"><Coins className="w-4 h-4 text-brand-teal" /> Eligible Government Schemes</h3>
            <div className="space-y-3">
              {matchedSchemes.slice(0, 2).map((sch) => (
                <div key={sch.id} className="p-4 rounded-xl border border-slate-900 bg-slate-950/40 text-xs flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-200">{sch.name}</h4>
                    <span className="font-mono text-brand-teal font-bold">{sch.matchScore}% Match</span>
                  </div>
                  <p className="text-slate-400">{sch.benefits}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  };

  // 2. EMPLOYER DASHBOARD EXPERIENCE
  const renderEmployerDashboard = () => {
    const candidates = getCitizensList();

    return (
      <div className="space-y-8 animate-fade-in">
        {/* KPI metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Verified Workers Directory</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">1,240</span>
            <span className="text-[9px] text-brand-emerald mt-1 block">Credential checked profiles</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Open Vacancies</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">15</span>
            <span className="text-[9px] text-brand-teal mt-1 block">Active recruit posts</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Interviews Pending</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">8</span>
            <span className="text-[9px] text-brand-indigo mt-1 block">Scheduled evaluations</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Hiring Match Accuracy</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">94%</span>
            <span className="text-[9px] text-brand-emerald mt-1 block">Direct skills matching</span>
          </div>
        </div>

        {/* Split candidates database vs post vacancy card */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Candidate database directory - 2 cols */}
          <div className="xl:col-span-2 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200 border-b border-brand-border pb-3 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-brand-indigo" />
                Verified Candidate Pipelines
              </h3>

              <div className="overflow-x-auto mt-4">
                <table className="w-full text-xs text-left text-slate-300">
                  <thead className="text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-900">
                    <tr>
                      <th className="py-2.5">Candidate Name</th>
                      <th>District</th>
                      <th>Trust Index</th>
                      <th>Primary Skills</th>
                      <th className="text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-950/40">
                    {candidates.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-900/30 transition-colors">
                        <td className="py-3 font-semibold text-slate-200">{c.name}</td>
                        <td>{c.district}</td>
                        <td className="font-mono text-brand-emerald font-bold">{c.trustIndex}%</td>
                        <td className="truncate max-w-[130px]">{c.skills.join(', ')}</td>
                        <td className="text-right">
                          <button 
                            onClick={() => {
                              selectCitizen(c.id);
                              router.push('/profile');
                            }}
                            className="px-3 py-1 bg-slate-950 hover:bg-slate-900 border border-brand-border rounded text-[10px] font-bold text-slate-350"
                          >
                            Inspect Passport
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button 
              onClick={() => router.push('/profile')}
              className="mt-6 py-2.5 border border-brand-border rounded-xl text-center text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            >
              Browse Full Candidate Directory
            </button>
          </div>

          {/* Post vacancies dashboard card */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200 border-b border-brand-border pb-3 flex items-center gap-1.5">
                <Plus className="w-4.5 h-4.5 text-brand-teal" />
                Post New Vacancy
              </h3>

              <form className="space-y-3.5 mt-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-500 block font-mono">Job Title</label>
                  <input type="text" placeholder="e.g. Masonry Crew Lead" className="w-full p-2 bg-slate-950 border border-brand-border rounded-lg text-slate-300" />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500 block font-mono">Company / Site Location</label>
                  <input type="text" placeholder="e.g. Noida Sector 62" className="w-full p-2 bg-slate-950 border border-brand-border rounded-lg text-slate-300" />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500 block font-mono">Salary Range / Month</label>
                  <input type="text" placeholder="e.g. ₹18,000" className="w-full p-2 bg-slate-950 border border-brand-border rounded-lg text-slate-300" />
                </div>
              </form>
            </div>

            <button className="w-full py-3 bg-brand-teal hover:bg-teal-600 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow-md mt-6">
              POST VACANCY
            </button>
          </div>
        </div>

        {/* Recruitment analytics Recharts chart */}
        <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-brand-border pb-3 mb-6">Recruitment Analytics by Sector</h3>
          
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RECRUITMENT_STATS}>
                <XAxis dataKey="category" stroke="#475569" fontSize={10} />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#060c22', borderColor: '#1e293b' }} />
                <Bar dataKey="matches" fill={COLORS.teal} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  // 3. NGO WORKER DASHBOARD EXPERIENCE
  const renderNGODashboard = () => {
    const beneficiaries = getCitizensList();

    return (
      <div className="space-y-8 animate-fade-in">
        {/* NGO KPI metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Active Beneficiaries</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">112</span>
            <span className="text-[9px] text-brand-teal mt-1 block">Field operations Bihar & UP</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">High Risk Cases Flagged</span>
            <span className="text-2xl font-extrabold text-rose-500 mt-1 block font-mono">4</span>
            <span className="text-[9px] text-rose-400 mt-1 block">Requires priority What-If checks</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Interventions Resolved</span>
            <span className="text-2xl font-extrabold text-brand-emerald mt-1 block font-mono">24</span>
            <span className="text-[9px] text-brand-emerald mt-1 block">Welfare packages successfully hyd</span>
          </div>
        </div>

        {/* Case Directory Table */}
        <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200 border-b border-brand-border pb-3 flex items-center gap-1.5">
            <Activity className="w-4.5 h-4.5 text-brand-teal" />
            NGO Beneficiary Case Directory
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-900">
                <tr>
                  <th className="py-2.5">Beneficiary Name</th>
                  <th>Target Location</th>
                  <th>Predicted Risk Type</th>
                  <th>Risk Score</th>
                  <th>Case Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-950/40">
                {beneficiaries.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="py-3 font-semibold text-slate-200">{b.name}</td>
                    <td>{b.originLocation}</td>
                    <td className="font-semibold text-rose-400">
                      {b.id === 'ramesh-kumar' && 'Employment Instability'}
                      {b.id === 'sunita-devi' && 'College Dropout Risk'}
                      {b.id === 'rahim-ansari' && 'Crop yield drought crisis'}
                      {b.id === 'meera-patel' && 'Market access margin collapse'}
                    </td>
                    <td className="font-mono font-bold">{b.riskScore}%</td>
                    <td>
                      <span className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded ${
                        b.riskScore < 40 
                          ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20' 
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
                      }`}>
                        {b.riskScore < 40 ? 'RESOLVED' : 'HIGH_VULNERABLE'}
                      </span>
                    </td>
                    <td className="text-right">
                      <button 
                        onClick={() => {
                          selectCitizen(b.id);
                          router.push('/future-path');
                        }}
                        className="px-3.5 py-1 bg-brand-indigo hover:bg-indigo-700 text-white font-bold text-[10px] rounded"
                      >
                        Simulate Intervention
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regional NGO support resources card */}
        <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-brand-border pb-3">Field Worker Allocations</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            NGO case managers are assigned to district clusters based on predicted hotspots.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-900">
              <span className="text-slate-500 block">PATNA CLUSTER</span>
              <span className="text-slate-200 font-bold">12 Active Field agents</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-900">
              <span className="text-slate-500 block">BAHRAICH CLUSTER</span>
              <span className="text-slate-200 font-bold">8 Active Field agents</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-900">
              <span className="text-slate-500 block">AHMEDABAD CLUSTER</span>
              <span className="text-slate-200 font-bold">6 Active Field agents</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 4. GOVERNMENT OFFICER DASHBOARD EXPERIENCE (ORIGINAL DETAILED DASHBOARD)
  const renderGovernmentDashboard = () => {
    return (
      <div className="space-y-8 animate-fade-in">
        {/* KPI counters block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div 
                key={idx} 
                className="p-5 rounded-2xl border border-brand-border bg-brand-panel shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`h-9 w-9 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${kpi.color}`} />
                  </div>
                </div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {kpi.name}
                </h4>
                <p className="text-2xl font-extrabold text-white mt-1 font-mono tracking-tight">
                  {kpi.value}
                </p>
                <span className="text-[10px] text-slate-500 block mt-1">
                  {kpi.sub}
                </span>
              </div>
            );
          })}
        </div>

        {/* Invisible Crisis Detector™ */}
        <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-5">
          <div className="border-b border-brand-border pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-4.5 h-4.5 text-rose-500 animate-pulse" />
                Invisible Crisis Detector™
              </h3>
              <p className="text-xs text-slate-500">
                Vulnerabilities predicted by AI before they materialize into acute crises.
              </p>
            </div>
            <span className="text-[10px] font-mono uppercase bg-rose-500/10 border border-rose-500/20 text-rose-400 px-2.5 py-1 rounded font-bold">
              4 Priority Targets Identified
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {CRISIS_CASES.map((cc) => (
              <div 
                key={cc.id}
                className="p-4 rounded-xl border border-slate-900 bg-slate-950/40 hover:border-slate-800 flex flex-col justify-between gap-4 group transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xs text-slate-100 group-hover:text-brand-teal transition-colors">
                        {cc.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-mono">{cc.location}</p>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                      {cc.score}% Conf
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block font-mono">Predicted Vulnerability</span>
                    <span className="text-xs text-slate-200 font-bold flex items-center gap-1">
                      <ChevronRight className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      {cc.riskType}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed border-t border-slate-900 pt-2">
                    {cc.reason}
                  </p>
                </div>

                <button 
                  onClick={() => handleSelectVulnerable(cc.id)}
                  className="w-full py-2 bg-slate-950 hover:bg-slate-900 border border-brand-border rounded-lg text-[10px] font-bold text-slate-350 transition-colors flex items-center justify-center gap-1 group-hover:border-slate-700"
                >
                  Analyze Profile DNA
                  <ArrowRight className="w-3 h-3 text-slate-450 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Social Impact Dashboard (Projections) */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-2 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel flex flex-col justify-between">
            <div className="border-b border-brand-border pb-3 mb-6">
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4.5 h-4.5 text-brand-teal" />
                Social Impact Dashboard
              </h3>
              <p className="text-xs text-slate-500">
                Projected outcomes if JeevanOS scales to cover 10,000 citizens.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400 flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-brand-emerald" /> Jobs Unlocked</span>
                  <span className="text-slate-200 font-extrabold">2,300 <span className="text-slate-500 font-normal">/ 10,000</span></span>
                </div>
                <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-emerald h-full rounded-full" style={{ width: '23%' }}></div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400 flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5 text-brand-indigo" /> Students Retained</span>
                  <span className="text-slate-200 font-extrabold">1,500 <span className="text-slate-500 font-normal">/ 10,000</span></span>
                </div>
                <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-indigo h-full rounded-full" style={{ width: '15%' }}></div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400 flex items-center gap-1.5"><Heart className="w-3.5 h-3.5 text-rose-500" /> Health Coverages</span>
                  <span className="text-slate-200 font-extrabold">900 <span className="text-slate-500 font-normal">/ 10,000</span></span>
                </div>
                <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full overflow-hidden">
                  <div className="bg-rose-500 h-full rounded-full" style={{ width: '9%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Area chart trend */}
          <div className="xl:col-span-2 p-6 rounded-2xl border border-brand-border bg-brand-panel flex flex-col justify-between glass-panel">
            <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-4">
              <div>
                <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider">
                  Vulnerability Risk Trend Index
                </h3>
                <p className="text-xs text-slate-500">
                  Calculated aggregate risk indices under pilot District Interventions.
                </p>
              </div>
            </div>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={RISK_TREND_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorFinancial" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.indigo} stopOpacity={0.2}/>
                      <stop offset="95%" stopColor={COLORS.indigo} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEmployment" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.teal} stopOpacity={0.2}/>
                      <stop offset="95%" stopColor={COLORS.teal} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#475569" fontSize={9} />
                  <YAxis stroke="#475569" fontSize={9} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#060c22', borderColor: '#1e293b', borderRadius: '12px' }}
                  />
                  <Area type="monotone" dataKey="Financial" stroke={COLORS.indigo} strokeWidth={2} fillOpacity={1} fill="url(#colorFinancial)" />
                  <Area type="monotone" dataKey="Employment" stroke={COLORS.teal} strokeWidth={2} fillOpacity={1} fill="url(#colorEmployment)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Secondary Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Education bar */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel flex flex-col glass-panel">
            <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider mb-1">
              Education Status Analysis
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Structural analysis of citizen educational credentials.
            </p>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EDUCATION_DATA} layout="vertical" margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                  <XAxis type="number" stroke="#475569" fontSize={9} />
                  <YAxis dataKey="name" type="category" stroke="#475569" fontSize={9} width={80} />
                  <Tooltip contentStyle={{ backgroundColor: '#060c22', borderColor: '#1e293b' }} />
                  <Bar dataKey="count" fill={COLORS.teal} radius={[0, 4, 4, 0]}>
                    {EDUCATION_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 1 ? COLORS.indigo : COLORS.teal} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Health segment */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel flex flex-col justify-between glass-panel">
            <div>
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider mb-1">
                Healthcare Gap Indicators
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Households flagged with high health risk or lack of clinic insurance.
              </p>
            </div>

            <div className="h-44 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={HEALTH_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={60}
                    dataKey="value"
                  >
                    <Cell fill={COLORS.emerald} />
                    <Cell fill={COLORS.amber} />
                    <Cell fill={COLORS.rose} />
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#060c22', borderColor: '#1e293b' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-xs mt-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-emerald"></span> Good Health (Covered)
                </span>
                <span className="font-mono font-bold text-slate-200">68%</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500"></span> Poor/Chronic (Vulnerable)
                </span>
                <span className="font-mono font-bold text-slate-200">24%</span>
              </div>
            </div>
          </div>

          {/* Registry feed list */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel flex flex-col justify-between glass-panel">
            <div>
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider mb-1">
                Live Activity Registry
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Real-time intervention deployments across regional clusters.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[200px]">
              <div className="p-2.5 rounded-xl border border-slate-900 bg-slate-950/40 text-xs flex flex-col gap-1">
                <div className="flex items-center justify-between text-slate-400 font-mono text-[9px]">
                  <span>MIGRANT-0034</span>
                  <span>Just Now</span>
                </div>
                <p className="text-slate-200">
                  <strong className="text-brand-teal">Ramesh Kumar</strong>: Delhi site logs updated. Supervisor ID initialized.
                </p>
              </div>
              <div className="p-2.5 rounded-xl border border-slate-900 bg-slate-950/40 text-xs flex flex-col gap-1">
                <div className="flex items-center justify-between text-slate-400 font-mono text-[9px]">
                  <span>STUDENT-0412</span>
                  <span>12 mins ago</span>
                </div>
                <p className="text-slate-200">
                  <strong className="text-brand-indigo">Sunita Devi</strong>: Applied Ladli Laxmi scholarship portal credentials.
                </p>
              </div>
            </div>

            <Link
              href="/profile"
              className="mt-4 py-2 text-center text-xs font-semibold border border-brand-border rounded-xl text-slate-300 hover:text-white hover:border-slate-500 transition-colors flex items-center justify-center gap-1.5 group"
            >
              Review Citizen Directory
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const renderSchoolDashboard = () => {
    const students = getCitizensList().filter(c => c.assignedSchool === organization);

    return (
      <div className="space-y-8 animate-fade-in">
        {/* KPI metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Enrolled Students</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">1,824</span>
            <span className="text-[9px] text-brand-emerald mt-1 block">Aadhaar verified files</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">High Dropout Risk</span>
            <span className="text-2xl font-extrabold text-rose-500 mt-1 block font-mono">12</span>
            <span className="text-[9px] text-rose-400 mt-1 block">Vulnerability alerts pending</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Scholarships Applied</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">340</span>
            <span className="text-[9px] text-brand-teal mt-1 block">NSP stipends in pipeline</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Academic Mentors</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">28</span>
            <span className="text-[9px] text-brand-indigo mt-1 block">Active monitors deployed</span>
          </div>
        </div>

        {/* Warning Directory */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200 border-b border-brand-border pb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4.5 h-4.5 text-brand-indigo" />
              High-Risk Student Warning Registry
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-900">
                  <tr>
                    <th className="py-2.5">Student Name</th>
                    <th>Jeevan ID</th>
                    <th>Dropout Risk</th>
                    <th>Vulnerability Reason</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-950/40">
                  {students.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-900/30 transition-colors">
                      <td className="py-3 font-semibold text-slate-200">{c.name}</td>
                      <td className="font-mono">{c.jeevanId}</td>
                      <td className="font-mono text-rose-500 font-bold">{c.riskScore}%</td>
                      <td className="truncate max-w-[200px] text-slate-400">
                        {c.riskBreakdown?.[0]?.label || 'Family income tuition gap'}
                      </td>
                      <td className="text-right">
                        <button 
                          onClick={() => {
                            selectCitizen(c.id);
                            router.push('/profile');
                          }}
                          className="px-3 py-1 bg-slate-950 hover:bg-slate-900 border border-brand-border rounded text-[10px] font-bold text-slate-350"
                        >
                          View Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* School Action Plan Card */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200 border-b border-brand-border pb-3">
                School Retention Toolkit
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Assign direct scholastic interventions to prevent students from exiting secondary programs.
              </p>
              <div className="space-y-2.5 text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-900">
                  <span className="text-slate-500 block">NSP Direct Deposit Link</span>
                  <span className="text-brand-teal font-bold">12 verified accounts</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-900">
                  <span className="text-slate-500 block">Aadhaar Parent Consent Forms</span>
                  <span className="text-amber-400 font-bold">4 forms pending upload</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => router.push('/future-path')}
              className="w-full py-3 bg-brand-indigo hover:bg-indigo-700 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow shadow-indigo-500/15"
            >
              Simulate Education Scenarios
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderHealthcareDashboard = () => {
    const patients = getCitizensList().filter(c => c.assignedHospital === organization);

    return (
      <div className="space-y-8 animate-fade-in">
        {/* KPI metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Patients Monitored</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">2,410</span>
            <span className="text-[9px] text-brand-emerald mt-1 block">Aadhaar key mapped</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Chronic Patients</span>
            <span className="text-2xl font-extrabold text-rose-500 mt-1 block font-mono">8</span>
            <span className="text-[9px] text-rose-400 mt-1 block">Requires priority gold card</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Ayushman Coverage Gap</span>
            <span className="text-2xl font-extrabold text-amber-500 mt-1 block font-mono">35%</span>
            <span className="text-[9px] text-amber-400 mt-1 block">Targeting card enrollments</span>
          </div>
          <div className="p-5 rounded-xl border border-brand-border bg-brand-panel">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Active Health Interventions</span>
            <span className="text-2xl font-extrabold text-white mt-1 block font-mono">18</span>
            <span className="text-[9px] text-brand-teal mt-1 block">Ayushman gold cards dispatched</span>
          </div>
        </div>

        {/* Patients Registry */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200 border-b border-brand-border pb-3 flex items-center gap-1.5">
              <Heart className="w-4.5 h-4.5 text-rose-500" />
              High chronic risk Patient registry
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-900">
                  <tr>
                    <th className="py-2.5">Patient Name</th>
                    <th>Jeevan ID</th>
                    <th>Health status</th>
                    <th>Vulnerability Cause</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-950/40">
                  {patients.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-900/30 transition-colors">
                      <td className="py-3 font-semibold text-slate-200">{c.name}</td>
                      <td className="font-mono">{c.jeevanId}</td>
                      <td>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          c.healthStatus === 'Poor' || c.healthStatus === 'Chronic'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20'
                        }`}>
                          {c.healthStatus.toUpperCase()}
                        </span>
                      </td>
                      <td className="truncate max-w-[200px] text-slate-400">
                        {c.riskBreakdown?.find(r => r.label.includes('Insurance') || r.label.includes('Health'))?.label || 'Lack of medical insurance cover'}
                      </td>
                      <td className="text-right">
                        <button 
                          onClick={() => {
                            selectCitizen(c.id);
                            router.push('/profile');
                          }}
                          className="px-3 py-1 bg-slate-950 hover:bg-slate-900 border border-brand-border rounded text-[10px] font-bold text-slate-350"
                        >
                          View Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Healthcare Card Issuance */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200 border-b border-brand-border pb-3">
                PM-JAY Gold Card Dispatcher
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Directly approve and print Ayushman Bharat PM-JAY gold cards to mitigate family debt risks.
              </p>
              <div className="space-y-2.5 text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-900">
                  <span className="text-slate-500 block">Verified Aadhaar Matches</span>
                  <span className="text-brand-emerald font-bold">14 verified matches</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-900">
                  <span className="text-slate-500 block">Pending Biometrics Auth</span>
                  <span className="text-amber-400 font-bold">2 pending auth</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => router.push('/future-path')}
              className="w-full py-3 bg-brand-teal hover:bg-teal-600 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow shadow-teal-500/15"
            >
              Simulate Health Interventions
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Conditionally render dashboards based on V4 user role
  if (role === 'citizen') {
    return renderCitizenDashboard();
  }
  if (role === 'employer') {
    return renderEmployerDashboard();
  }
  if (role === 'ngo') {
    return renderNGODashboard();
  }
  if (role === 'school') {
    return renderSchoolDashboard();
  }
  if (role === 'healthcare') {
    return renderHealthcareDashboard();
  }
  return renderGovernmentDashboard();
}
