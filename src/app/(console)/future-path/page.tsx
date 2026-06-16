'use client';

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ShieldAlert, 
  ShieldCheck, 
  Coins, 
  Briefcase, 
  GraduationCap, 
  Heart,
  RefreshCw,
  Sliders,
  TrendingUp,
  Workflow,
  HelpCircle,
  FileText,
  UserCheck
} from 'lucide-react';
import { useJeevanState, getSimulatedCitizen, DEMO_CITIZENS } from '@/lib/db';

const SCENARIOS = [
  { id: 'skill', name: 'Skill Certification & Upskilling', desc: 'Certifies current informal skills and enrolls citizen in high-demand supervisor training portals.', icon: Briefcase, color: 'text-brand-indigo bg-brand-indigo/10 border-brand-indigo/25' },
  { id: 'scholarship', name: 'Educational Scholarship & Mentorship', desc: 'Injects study stipends and links citizen to regional girl-child support monitors.', icon: GraduationCap, color: 'text-brand-teal bg-brand-teal/10 border-brand-teal/25' },
  { id: 'health', name: 'Ayushman Bharat Healthcare Support', desc: 'Issues Ayushman card containing ₹5 Lakhs coverage to neutralize medical debt risks.', icon: Heart, color: 'text-rose-500 bg-rose-500/10 border-rose-500/25' },
  { id: 'benefit', name: 'Welfare Benefit Auto-Eligibility', desc: 'Locates and automatically enrolls citizen in local Panchayat schemes (PM-SVANidhi, PM-KISAN).', icon: Coins, color: 'text-amber-500 bg-amber-500/10 border-amber-500/25' }
];

export default function FuturePathPage() {
  const { activeId, selectCitizen, activeInterventions, toggleIntervention, clearInterventions } = useJeevanState();
  const [animating, setAnimating] = useState(false);

  // Retrieve states for simulation
  const citizenBase = getSimulatedCitizen(activeId, []);
  const citizenSimulated = getSimulatedCitizen(activeId, activeInterventions);

  // Dynamic Timeline Milestone generator
  const getTimelineMilestones = () => {
    const isSkill = activeInterventions.includes('skill');
    const isScholarship = activeInterventions.includes('scholarship');
    const isHealth = activeInterventions.includes('health');
    const isBenefit = activeInterventions.includes('benefit');
    
    return [
      {
        month: 'Month 1',
        title: 'Integration & Welfare Portal Activation',
        desc: isHealth || isBenefit 
          ? `Cryptographic registration complete. Scheme status approved for: ${[isHealth ? 'Ayushman Bharat' : '', isBenefit ? 'PM-SVANidhi' : ''].filter(Boolean).join(', ')}.`
          : 'Pending system setup. Aadhaar credentials mapped but no active welfare coverage.',
        confidence: isHealth || isBenefit ? 95 : 45,
        status: isHealth || isBenefit ? 'Active' : 'Unstable',
        color: isHealth || isBenefit ? 'text-brand-teal border-brand-teal' : 'text-amber-500 border-amber-500'
      },
      {
        month: 'Month 3',
        title: 'Credentials & Skill Certification',
        desc: isSkill 
          ? `Vocational training certified. Practical competency logged on NSDC registries.`
          : isScholarship && activeId === 'sunita-devi'
          ? `Scholarship disbursements verified. Principal monitoring checklist active.`
          : 'Informal skill profile. Lacks official certifications and resume records.',
        confidence: isSkill || isScholarship ? 88 : 30,
        status: isSkill || isScholarship ? 'Verified' : 'Pending',
        color: isSkill || isScholarship ? 'text-brand-indigo border-brand-indigo' : 'text-slate-500 border-slate-700'
      },
      {
        month: 'Month 6',
        title: 'Workforce Placement & Match',
        desc: isSkill 
          ? `Site supervisor vacancy matched at L&T Construction. Initial salary stabilized.`
          : isScholarship && activeId === 'sunita-devi'
          ? 'Completed vocational preparation. College retention audits indicate low dropout probability.'
          : 'Irregular contract hiring. Susceptible to seasonal layoffs and daily wage cuts.',
        confidence: isSkill || (isScholarship && activeId === 'sunita-devi') ? 82 : 25,
        status: isSkill || (isScholarship && activeId === 'sunita-devi') ? 'Matched' : 'At Risk',
        color: isSkill || (isScholarship && activeId === 'sunita-devi') ? 'text-brand-emerald border-brand-emerald' : 'text-slate-550 border-slate-700'
      },
      {
        month: 'Month 12',
        title: 'Economic Autonomy',
        desc: activeInterventions.length === 4 
          ? 'Asset stabilization achieved. Target family successfully transitioned above poverty thresholds.'
          : 'Volatile income cycle remains. High probability of recurring debt liabilities.',
        confidence: activeInterventions.length === 4 ? 92 : 18,
        status: activeInterventions.length === 4 ? 'Stabilized' : 'Fragile',
        color: activeInterventions.length === 4 ? 'text-brand-emerald border-brand-emerald' : 'text-rose-500 border-rose-500'
      }
    ];
  };

  // Calculate dynamic success probability
  const getSuccessProbability = () => {
    const activeCount = activeInterventions.length;
    if (activeCount === 0) return 15;
    if (activeCount === 1) return 45;
    if (activeCount === 2) return 72;
    if (activeCount === 3) return 88;
    return 96;
  };

  const handleApplyAll = () => {
    setAnimating(true);
    setTimeout(() => {
      setAnimating(false);
      // Enable all 4 scenarios
      if (!activeInterventions.includes('skill')) toggleIntervention(activeId, 'skill');
      if (!activeInterventions.includes('scholarship')) toggleIntervention(activeId, 'scholarship');
      if (!activeInterventions.includes('health')) toggleIntervention(activeId, 'health');
      if (!activeInterventions.includes('benefit')) toggleIntervention(activeId, 'benefit');
    }, 1200);
  };

  // Pre-coded Action Plan checklists based on active scenarios
  const getActionPlan = () => {
    const list = [];
    if (activeInterventions.includes('skill')) {
      list.push("Confirm enrollment in regional NSDC Skill Registry portal.");
      list.push("Dispatch verified local reference portfolio to corporate construction/logistics recruitment boards.");
    }
    if (activeInterventions.includes('scholarship')) {
      list.push("Verify bank account credentials for direct benefit transfer (DBT) stipend deposit.");
      list.push("Assign local NGO school-principal monitoring checklist to track academic attendance.");
    }
    if (activeInterventions.includes('health')) {
      list.push("Print and laminate Ayushman Bharat gold identity card.");
      list.push("Register family dependents under regional primary healthcare network.");
    }
    if (activeInterventions.includes('benefit')) {
      list.push("Verify Aadhaar verification logs at digital Seva Kendra office.");
      list.push("Disburse working capital micro-loans via automated UPI merchant setup.");
    }
    if (list.length === 0) {
      list.push("Select and toggle one or more interventions in the What-If Simulator deck to construct the Action Plan.");
    }
    return list;
  };

  return (
    <div className="space-y-8 relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-wide flex items-center gap-2">
            <Sparkles className="w-5.5 h-5.5 text-brand-teal" />
            FuturePath AI™ Simulator
          </h2>
          <p className="text-slate-400 text-sm">
            cinematic outcome comparator. Toggle scenarios, model probability vectors, and review explainable action plans.
          </p>
        </div>

        {/* Demo selectors */}
        <div className="flex flex-wrap items-center gap-2">
          {Object.keys(DEMO_CITIZENS).map(cid => (
            <button
              key={cid}
              onClick={() => selectCitizen(cid)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                activeId === cid 
                  ? 'bg-brand-indigo/10 border-brand-indigo/35 text-slate-100'
                  : 'bg-slate-950/20 border-slate-900 text-slate-450 hover:text-slate-200'
              }`}
            >
              {cid.split('-')[0].toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: What-If Console (1/3) vs Cinematic Outcomes (2/3) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column: What-If Simulator Deck */}
        <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-6 h-fit">
          <div className="border-b border-brand-border pb-3 flex items-center justify-between">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-350 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-slate-500" />
              What-If Simulator™
            </h3>
            
            <button 
              onClick={() => clearInterventions(activeId)}
              className="text-[10px] text-slate-500 hover:text-slate-300 transition-colors underline font-mono"
            >
              Reset Scenarios
            </button>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Toggle public welfare interventions below to test expected improvements in income, risk, and opportunities.
          </p>

          <div className="space-y-3">
            {SCENARIOS.map((scen) => {
              const isActive = activeInterventions.includes(scen.id);
              const Icon = scen.icon;
              return (
                <button
                  key={scen.id}
                  onClick={() => toggleIntervention(activeId, scen.id)}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    isActive 
                      ? 'bg-slate-900 border-brand-indigo/60 text-slate-100 shadow-md shadow-indigo-500/5'
                      : 'bg-slate-950/30 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className={`p-1.5 rounded-lg ${scen.color}`}>
                      <Icon className="w-4 h-4 shrink-0" />
                    </div>
                    <span className="text-xs font-bold text-slate-200">{scen.name}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-relaxed pl-8">
                    {scen.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleApplyAll}
            disabled={animating || activeInterventions.length === 4}
            className="w-full py-3 bg-brand-indigo hover:bg-indigo-700 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow-lg shadow-indigo-500/10 flex items-center justify-center gap-2 disabled:opacity-40"
          >
            {animating ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Sparkles className="w-4 h-4 fill-white text-white" />
            )}
            DEPLOY ALL INTERVENTIONS
          </button>
        </div>

        {/* Right Column: Outcomes Timeline Dashboard (col-span-2) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Cinematic 3-Column State Mirror */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            
            {/* COLUMN A: CURRENT LIFE */}
            <div className="p-5 rounded-xl border border-brand-border bg-brand-panel flex flex-col justify-between glass-panel">
              <div className="border-b border-brand-border pb-3 mb-4 flex justify-between items-center">
                <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 font-bold">1. Current Life</span>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400"></span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-slate-500 block font-mono">Job & Role</span>
                  <span className="text-slate-200 font-bold">{citizenBase.currentJob || 'No verified log'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Monthly Income</span>
                  <span className="text-slate-200 font-extrabold font-mono">₹{citizenBase.monthlyIncome.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Welfare Gaps</span>
                  <span className="text-slate-300 font-semibold">{citizenBase.governmentBenefits.join(', ') || 'No active welfare cover'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Overall Risk Index</span>
                  <span className="text-rose-400 font-extrabold font-mono">{citizenBase.riskScore}% Risk</span>
                </div>
              </div>
            </div>

            {/* COLUMN B: PREDICTED FUTURE WITHOUT */}
            <div className="p-5 rounded-xl border border-slate-900 bg-slate-950/20 flex flex-col justify-between opacity-80 hover:opacity-100 transition-opacity">
              <div className="border-b border-slate-900 pb-3 mb-4 flex justify-between items-center">
                <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 font-bold">2. Future (No Support)</span>
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
              </div>

              {/* Hardcode negative projections for the active citizen */}
              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-slate-500 block font-mono">Projected Income</span>
                  <span className="text-rose-400 font-extrabold font-mono">
                    ₹{activeId === 'ramesh-kumar' ? '4,500' : activeId === 'sunita-devi' ? '0 (Dropout)' : activeId === 'rahim-ansari' ? '3,000' : '5,000'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Vulnerability Risks</span>
                  <span className="text-rose-400 font-semibold leading-relaxed block">
                    {activeId === 'ramesh-kumar' && 'Debt trap liability from private seed-lender terms.'}
                    {activeId === 'sunita-devi' && 'College withdrawal. Early marriage pressure.'}
                    {activeId === 'rahim-ansari' && 'Farm yield collapse due to monsoon failure.'}
                    {activeId === 'meera-patel' && 'Supply locks, artisan earnings drop below food index.'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Household Outcome</span>
                  <span className="text-rose-400 font-bold font-mono">Vulnerability State: High</span>
                </div>
              </div>
            </div>

            {/* COLUMN C: PREDICTED FUTURE WITH Support */}
            <div className={`p-5 rounded-xl border flex flex-col justify-between transition-all duration-300 ${
              activeInterventions.length > 0
                ? 'bg-brand-navy border-brand-emerald/40 shadow-lg'
                : 'bg-slate-950/20 border-brand-border opacity-50'
            }`}>
              <div className="border-b border-brand-border pb-3 mb-4 flex justify-between items-center">
                <span className="text-[9px] uppercase font-mono tracking-widest text-slate-400 font-bold">3. Future (JeevanOS)</span>
                <span className={`h-1.5 w-1.5 rounded-full ${activeInterventions.length > 0 ? 'bg-brand-emerald animate-pulse' : 'bg-slate-700'}`}></span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-slate-500 block font-mono">Projected Role</span>
                  <span className="text-brand-emerald font-bold">{citizenSimulated.currentJob || 'Welfare Active'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Projected Income</span>
                  <span className={`font-extrabold font-mono ${activeInterventions.length > 0 ? 'text-brand-emerald' : 'text-slate-500'}`}>
                    ₹{citizenSimulated.monthlyIncome.toLocaleString()} / month
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Welfare Cover</span>
                  <span className="text-brand-teal font-semibold truncate block max-w-[170px]">{citizenSimulated.governmentBenefits.join(', ')}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono">Predicted Risk Index</span>
                  <span className={`font-extrabold font-mono ${activeInterventions.length > 0 ? 'text-brand-emerald' : 'text-slate-500'}`}>
                    {citizenSimulated.riskScore}% Risk
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Timeline V2 */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-6">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-350 flex items-center gap-2 border-b border-brand-border pb-3">
              <Workflow className="w-4.5 h-4.5 text-brand-teal" />
              FuturePath AI™ V2: 12-Month Projections Timeline
            </h3>
            
            <div className="relative border-l-2 border-slate-800 ml-4 pl-8 space-y-8">
              {getTimelineMilestones().map((m, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline circle node */}
                  <span className={`absolute -left-[41px] top-0.5 rounded-full bg-slate-950 border-2 h-5.5 w-5.5 flex items-center justify-center ${m.color}`}>
                    <span className="text-[9px] font-bold font-mono">{idx + 1}</span>
                  </span>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-start bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                    {/* Time & Title */}
                    <div className="lg:col-span-1">
                      <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-brand-teal block">{m.month}</span>
                      <h4 className="font-bold text-xs text-slate-100 mt-1">{m.title}</h4>
                      <span className={`inline-block text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border mt-2 ${m.color}`}>
                        {m.status}
                      </span>
                    </div>
                    
                    {/* Outcomes / Description */}
                    <div className="lg:col-span-2">
                      <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 font-bold block mb-1">Projected Outcomes</span>
                      <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
                    </div>
                    
                    {/* Confidence gauge */}
                    <div className="lg:col-span-1 flex flex-col items-center justify-center lg:border-l lg:border-slate-900 lg:pl-4">
                      <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 font-bold block mb-2">Impact Confidence</span>
                      <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full overflow-hidden mb-1">
                        <div className={`h-full rounded-full transition-all duration-500 ${
                          m.confidence >= 80 ? 'bg-brand-emerald' : m.confidence >= 50 ? 'bg-brand-teal' : 'bg-rose-500'
                        }`} style={{ width: `${m.confidence}%` }}></div>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-250">{m.confidence}% Confidence</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Probability of Success & Action Plan Panels */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            
            {/* Probability Circle - 2 cols */}
            <div className="md:col-span-2 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel flex flex-col items-center justify-center text-center gap-3">
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">
                Probability of Success
              </span>
              
              {/* Massive dial */}
              <div className="relative h-28 w-28 flex items-center justify-center mt-2">
                <svg className="w-full h-full transform -rotate-90">
                  <circle 
                    cx="56" 
                    cy="56" 
                    r="44" 
                    strokeWidth="8" 
                    stroke="#1e293b" 
                    fill="transparent" 
                  />
                  <circle 
                    cx="56" 
                    cy="56" 
                    r="44" 
                    strokeWidth="8" 
                    stroke="#10b981" 
                    fill="transparent" 
                    strokeDasharray={2 * Math.PI * 44}
                    strokeDashoffset={2 * Math.PI * 44 * (1 - getSuccessProbability() / 100)}
                    strokeLinecap="round"
                    className="text-brand-emerald transition-all duration-500"
                  />
                </svg>
                <span className="absolute font-mono font-extrabold text-2xl text-white">
                  {getSuccessProbability()}%
                </span>
              </div>

              <span className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                Probability that the interventions prevent distress migration and secure household stability.
              </span>
            </div>

            {/* Recommended Action Plan Checklist - 3 cols */}
            <div className="md:col-span-3 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-brand-indigo flex items-center gap-2 mb-4 border-b border-brand-border pb-2">
                  <Workflow className="w-4 h-4 text-brand-indigo" />
                  Recommended Action Plan
                </h4>

                <div className="space-y-3 text-xs text-slate-350">
                  {getActionPlan().map((act, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <span className="h-4 w-4 rounded-md bg-brand-indigo/10 border border-brand-indigo/30 flex items-center justify-center text-[10px] text-brand-indigo font-mono font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="leading-relaxed">{act}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-[10px] text-slate-500 font-mono mt-4 border-t border-slate-900 pt-3 flex justify-between items-center">
                <span>PLAN_GENERATOR: GEMINI PRO v2.5</span>
                <span>SECURE ACTION PLAN</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
