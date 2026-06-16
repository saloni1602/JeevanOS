'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Fingerprint, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  TrendingUp,
  Brain,
  Award,
  AlertCircle,
  Network,
  Activity,
  UserCheck
} from 'lucide-react';
import { getCitizensList, getCitizen, getJobs, getSchemes, useJeevanState } from '@/lib/db';

export default function ProfilePage() {
  const { activeId, selectCitizen, activeInterventions, role } = useJeevanState();
  
  // Helper for Trust Passport V2 sub-verification statuses
  const getSubVerifications = () => {
    return [
      { 
        type: 'Identity', 
        status: 'Verified', 
        source: 'UIDAI Aadhaar API', 
        date: '2026-06-08 10:12' 
      },
      { 
        type: 'Skill', 
        status: activeInterventions.includes('skill') ? 'Verified' : 'Unverified', 
        source: activeInterventions.includes('skill') ? 'NSDC Portal / L&T Cert' : 'No Certified Log', 
        date: activeInterventions.includes('skill') ? '2026-06-10 02:00' : 'N/A' 
      },
      { 
        type: 'Community', 
        status: activeCitizen.id === 'sunita-devi' || activeCitizen.id === 'rahim-ansari' ? 'Verified' : 'Pending', 
        source: 'Gram Panchayat Board', 
        date: '2026-06-05 16:45' 
      },
      { 
        type: 'Employment', 
        status: activeCitizen.employmentStatus === 'Employed' || activeInterventions.includes('skill') ? 'Verified' : 'Self-Reported', 
        source: activeInterventions.includes('skill') ? 'L&T Construction Payroll' : 'Unverified Self-Report', 
        date: activeInterventions.includes('skill') ? '2026-06-10 02:00' : 'N/A' 
      }
    ];
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [pdfGenerating, setPdfGenerating] = useState(false);

  // Load list of citizens and active selected target
  const citizens = getCitizensList(searchQuery);
  const activeCitizen = getCitizen(activeId) || getCitizen('ramesh-kumar')!;

  // Load matching recommendations
  const matchedJobs = getJobs(activeCitizen.skills);
  const matchedSchemes = getSchemes(activeCitizen);

  // Scores visual helper
  const scoreProgress = (val: number, label: string, color: string) => (
    <div className="space-y-1">
      <div className="flex justify-between text-[10px] font-mono text-slate-400">
        <span>{label}</span>
        <span className="font-bold text-slate-200">{val}%</span>
      </div>
      <div className="w-full bg-slate-950 border border-slate-900 h-1.5 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${val}%` }}></div>
      </div>
    </div>
  );

  const triggerPdfDownload = () => {
    setPdfGenerating(true);
    setTimeout(() => {
      setPdfGenerating(false);
      const element = document.createElement("a");
      const file = new Blob([
        `JEEVANOS CITIZEN SECURITY FILE & TRUST PASSPORT\n=================================\nID: ${activeCitizen.id}\nName: ${activeCitizen.name}\nAge: ${activeCitizen.age}\nRole: ${activeCitizen.currentJob || 'Unassigned'}\nState: ${activeCitizen.state}\nTrust Index: ${activeCitizen.trustIndex}/100\nReliability: ${activeCitizen.reliabilityScore}/100\nSkills: ${activeCitizen.skills.join(', ')}\n\nECONOMIC MOBILITY: ${activeCitizen.dna.economicMobility}\n\nSTRENGTHS:\n- ${activeCitizen.dna.strengths.join('\n- ')}\n\nRISKS:\n- ${activeCitizen.dna.risks.join('\n- ')}\n=================================\nSignature: JeevanOS Cryptographic Seal`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${activeCitizen.id}-profile-dna.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 2000);
  };

  return (
    <div className={`grid grid-cols-1 ${role !== 'citizen' ? 'lg:grid-cols-4' : 'w-full'} gap-8`}>
      
      {/* Sidebar Selector Directory */}
      {role !== 'citizen' && (
        <div className="p-5 rounded-2xl border border-brand-border bg-brand-panel flex flex-col h-[calc(100vh-130px)] sticky top-20 glass-panel">
          <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Fingerprint className="w-4.5 h-4.5 text-brand-indigo" />
            Citizen Directory
          </h3>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name/skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-950/60 border border-brand-border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-indigo transition-colors"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {citizens.map((c) => {
              const isDemo = ['ramesh-kumar', 'sunita-devi', 'rahim-ansari', 'meera-patel'].includes(c.id);
              const isSelected = activeId === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => selectCitizen(c.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                    isSelected 
                      ? 'bg-slate-900 border-brand-indigo/60 shadow-md'
                      : 'bg-slate-950/20 border-slate-900 hover:bg-slate-900/30'
                  }`}
                >
                  <div className="truncate pr-2">
                    <h4 className="font-bold text-xs text-slate-200 truncate">{c.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {c.originLocation}
                    </span>
                  </div>
                  
                  {isDemo && (
                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      isSelected ? 'bg-brand-teal' : 'bg-slate-600'
                    }`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Profile Details */}
      <div className={`${role !== 'citizen' ? 'lg:col-span-3' : 'lg:col-span-4'} space-y-8`}>
        
        {/* Header Summary */}
        <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel flex flex-col md:flex-row justify-between items-start md:items-center gap-6 glass-panel relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-indigo/5 blur-3xl pointer-events-none"></div>

          <div className="flex items-center gap-4.5">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-slate-800 to-slate-950 border border-brand-border flex items-center justify-center text-slate-300 font-extrabold text-2xl relative shadow-lg">
              {activeCitizen.name.charAt(0)}
              <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-slate-950 flex items-center justify-center border border-brand-border">
                <Fingerprint className="w-3 h-3 text-brand-teal" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-white tracking-wide">{activeCitizen.name}</h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-indigo/10 border border-brand-indigo/25 text-brand-indigo font-bold">
                  ID: {activeCitizen.id.toUpperCase()}
                </span>
              </div>
              
              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-400 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Origin: {activeCitizen.originLocation}
                </span>
                <span>•</span>
                <span>Age: {activeCitizen.age}</span>
                <span>•</span>
                <span className="text-brand-teal font-semibold">Status: {activeCitizen.employmentStatus}</span>
              </div>
            </div>
          </div>

          {/* Overall Trust Index Gauge */}
          <div className="flex flex-col items-center gap-1 self-center md:self-auto shrink-0 bg-slate-950/40 border border-brand-border p-3.5 rounded-xl">
            <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 font-bold">Overall Trust Index</span>
            <span className="text-2xl font-extrabold text-brand-emerald font-mono">{activeCitizen.trustIndex}%</span>
            <span className="text-[9px] text-slate-400">Verifiable Record</span>
          </div>
        </div>

        {/* DNA & Passport Double Split */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          
          {/* ==========================================
              CITIZEN DNA™ FEATURE (col-span-3)
              ========================================== */}
          <div className="xl:col-span-3 space-y-6">
            
            <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-5">
              <div className="border-b border-brand-border pb-3 flex items-center justify-between">
                <h3 className="font-bold text-xs uppercase tracking-wider text-brand-indigo flex items-center gap-2">
                  <Brain className="w-4.5 h-4.5 text-brand-indigo" />
                  Citizen DNA™ Analyzer
                </h3>
                
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                  activeCitizen.dna.economicMobility === 'High' 
                    ? 'bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald' 
                    : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                }`}>
                  Mobility: {activeCitizen.dna.economicMobility}
                </span>
              </div>

              {/* DNA Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Strengths */}
                <div className="p-3.5 rounded-xl border border-slate-900 bg-slate-950/40 space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Strengths</span>
                  <ul className="space-y-1.5">
                    {activeCitizen.dna.strengths.map((str, i) => (
                      <li key={i} className="text-slate-200 flex items-start gap-2">
                        <span className="text-brand-emerald mt-0.5 font-bold">✓</span>
                        {str}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Risks */}
                <div className="p-3.5 rounded-xl border border-slate-900 bg-slate-950/40 space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Risks & Vulnerabilities</span>
                  <ul className="space-y-1.5">
                    {activeCitizen.dna.risks.map((r, i) => (
                      <li key={i} className="text-slate-200 flex items-start gap-2">
                        <span className="text-rose-500 mt-0.5 font-bold">!</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Opportunities */}
                <div className="p-3.5 rounded-xl border border-slate-900 bg-slate-950/40 space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Growth Opportunities</span>
                  <ul className="space-y-1.5">
                    {activeCitizen.dna.growthOpportunities.map((op, i) => (
                      <li key={i} className="text-slate-200 flex items-start gap-2">
                        <span className="text-brand-teal mt-0.5 font-bold">→</span>
                        {op}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support Network */}
                <div className="p-3.5 rounded-xl border border-slate-900 bg-slate-950/40 space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Support Network</span>
                  <ul className="space-y-1.5">
                    {activeCitizen.dna.supportNetwork.map((net, i) => (
                      <li key={i} className="text-slate-200 flex items-start gap-2">
                        <span className="text-brand-indigo mt-0.5 font-bold">●</span>
                        {net}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Document Status */}
              <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/60 space-y-2.5">
                <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold font-mono">Documentation Audit</span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-[10px]">
                  {Object.entries(activeCitizen.dna.documentationStatus).map(([doc, status]) => (
                    <div key={doc} className="p-2 bg-slate-950 rounded-lg border border-brand-border">
                      <span className="text-slate-400 block font-semibold mb-1 truncate">{doc}</span>
                      <span className={`font-mono font-bold uppercase text-[9px] ${
                        status === 'Verified' ? 'text-brand-emerald' : status === 'In Progress' ? 'text-amber-400' : 'text-slate-600'
                      }`}>
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobility Explanation */}
              <p className="text-[11px] text-slate-400 leading-relaxed italic border-t border-slate-900 pt-3">
                "AI Assessment: {activeCitizen.dna.mobilityExplanation}"
              </p>
            </div>

            {/* Explainable AI Score Decompositions */}
            <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-5">
              <h3 className="font-bold text-xs uppercase tracking-wider text-brand-teal flex items-center gap-2 border-b border-brand-border pb-3">
                <Brain className="w-4.5 h-4.5 text-brand-teal animate-pulse" />
                Explainable AI: Risk & Trust Score Decompositions
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Risk Score Breakdown */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Risk Weightings</span>
                    <span className="text-xs font-mono font-bold text-rose-400">Total: {activeCitizen.riskScore}%</span>
                  </div>
                  <div className="space-y-3">
                    {activeCitizen.riskBreakdown.map((r, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-350">{r.label}</span>
                          <span className="font-mono text-rose-400 font-semibold">+{r.value}%</span>
                        </div>
                        <div className="w-full bg-slate-950 border border-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-rose-500 rounded-full" style={{ width: `${r.value * 2}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trust Score Breakdown */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Trust Components</span>
                    <span className="text-xs font-mono font-bold text-brand-emerald">Total: {activeCitizen.trustIndex}%</span>
                  </div>
                  <div className="space-y-3">
                    {activeCitizen.trustBreakdown.map((t, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-350">{t.label}</span>
                          <span className="font-mono text-brand-emerald font-semibold">+{t.value}%</span>
                        </div>
                        <div className="w-full bg-slate-950 border border-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-emerald rounded-full" style={{ width: `${t.value * 2.5}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Explanation Layer Recommendations matching */}
            <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-brand-border pb-3">
                Auto-Matched Opportunities & Explainable rationales
              </h3>

              <div className="space-y-4">
                {/* Matching Scheme card */}
                {matchedSchemes.slice(0, 1).map((sch) => (
                  <div key={sch.id} className="p-4 rounded-xl border border-brand-teal/20 bg-brand-teal/5 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-brand-teal/10 border border-brand-teal/20 text-brand-teal font-bold uppercase">Government Scheme match</span>
                        <h4 className="font-bold text-sm text-slate-200 mt-1.5">{sch.name}</h4>
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-teal">{sch.matchScore}% Match</span>
                    </div>
                    
                    <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-900 pt-2">{sch.benefits}</p>
                    
                    {/* Explainable AI block */}
                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-900 space-y-1">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold font-mono block">Why was this recommendation made?</span>
                      <p className="text-[10px] text-brand-teal leading-relaxed">
                        • {sch.matchReason}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Matching Job card */}
                {matchedJobs.slice(0, 1).map((job) => (
                  <div key={job.id} className="p-4 rounded-xl border border-brand-emerald/20 bg-brand-emerald/5 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald font-bold uppercase">Contracted Job match</span>
                        <h4 className="font-bold text-sm text-slate-200 mt-1.5">{job.title} ({job.company})</h4>
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-emerald">{job.matchScore}% Match</span>
                    </div>
                    
                    <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-900 pt-2">{job.description}</p>
                    
                    {/* Explainable AI block */}
                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-900 space-y-1">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold font-mono block">Why was this recommendation made?</span>
                      <p className="text-[10px] text-brand-emerald leading-relaxed font-mono">
                        • {job.matchReason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ==========================================
              TRUST PASSPORT (col-span-2)
              ========================================== */}
          <div className="xl:col-span-2 space-y-6">
            
            {/* Passport Card container */}
            <div className="p-6 rounded-2xl border border-brand-border bg-gradient-to-b from-[#0b1430] to-[#040814] flex flex-col justify-between h-auto min-h-[580px] shadow-2xl relative overflow-hidden glass-panel">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-brand-indigo/10 blur-3xl pointer-events-none"></div>

              {/* Top info */}
              <div className="flex justify-between items-start border-b border-brand-border pb-4">
                <div className="flex items-center gap-2">
                  <Fingerprint className="w-5 h-5 text-brand-teal" />
                  <div>
                    <h4 className="font-extrabold text-[10px] text-white tracking-widest uppercase">JeevanOS Passport</h4>
                    <span className="text-[7px] text-slate-500 block font-mono -mt-0.5">SECURE VERIFIED LOG</span>
                  </div>
                </div>

                <div className="h-6 px-1.5 rounded border border-brand-emerald/20 bg-brand-emerald/5 flex items-center gap-1 shrink-0">
                  <Award className="w-3.5 h-3.5 text-brand-emerald" />
                  <span className="text-[8px] font-mono text-brand-emerald font-bold uppercase">Trust Index: {activeCitizen.trustIndex}%</span>
                </div>
              </div>

              {/* Profile card summary */}
              <div className="my-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-slate-950 border border-brand-border flex items-center justify-center font-bold text-white text-lg">
                    {activeCitizen.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-200 leading-none mb-1">{activeCitizen.name}</h3>
                    <span className="text-[9px] text-slate-400 font-mono block truncate max-w-[130px]">{activeCitizen.currentJob || 'No Formal Work Log'}</span>
                    <span className="text-[8px] text-slate-500 font-mono block mt-0.5">{activeCitizen.originLocation}</span>
                  </div>
                </div>

                {/* 4 sub score progress bars */}
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-900 space-y-2.5">
                  {scoreProgress(activeCitizen.reliabilityScore, 'Reliability Score', 'bg-brand-emerald')}
                  {scoreProgress(activeCitizen.skillConfidence, 'Skill Confidence Score', 'bg-brand-teal')}
                  {scoreProgress(activeCitizen.communityVerification, 'Community Verification Score', 'bg-brand-indigo')}
                  {scoreProgress(activeCitizen.economicStability, 'Economic Stability Score', 'bg-amber-500')}
                </div>

                {/* Trust Passport V2 Claims Verification Ledger */}
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-900 space-y-2">
                  <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 font-bold block">Trust Passport V2 Verifiable Claims</span>
                  <div className="space-y-2">
                    {getSubVerifications().map((v, i) => (
                      <div key={i} className="flex justify-between items-start text-[9px] border-b border-slate-900/40 pb-1.5 last:border-0 last:pb-0">
                        <div>
                          <span className="text-slate-350 font-bold block">{v.type}</span>
                          <span className="text-slate-500 block font-mono text-[7px]">{v.source}</span>
                        </div>
                        <div className="text-right">
                          <span className={`font-bold uppercase tracking-wider text-[8px] block ${
                            v.status === 'Verified' ? 'text-brand-emerald' : v.status === 'Pending' ? 'text-amber-400' : 'text-slate-500'
                          }`}>
                            {v.status}
                          </span>
                          <span className="text-slate-600 font-mono text-[7px] block">{v.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* QR and crypt seal */}
              <div className="flex items-center gap-3 border-t border-brand-border pt-4 mt-auto">
                <div className="h-9 w-9 bg-white p-0.5 rounded shrink-0">
                  <svg className="w-full h-full text-black" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2,2H6V6H2V2M2,18H6V22H2V18M18,2H22V6H18V2M18,18H22V22H18V18M8,8H16V16H8V8M3,3V5H5V3H3M21,3V5H19V3H21M3,21V19H5V21H3M21,21V19H19V21H21M9,9V15H15V9H9Z" />
                  </svg>
                </div>
                <div className="truncate">
                  <p className="text-[7px] font-mono text-slate-500">DIGITAL CRYPTO IDENTIFIER</p>
                  <p className="text-[9px] font-mono text-slate-350 truncate">JOS-UUID-{activeCitizen.id.toUpperCase()}</p>
                </div>
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={triggerPdfDownload}
              disabled={pdfGenerating}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-850 border border-brand-border hover:border-slate-500 rounded-2xl text-xs font-semibold text-slate-200 transition-colors flex items-center justify-center gap-2 shadow-inner"
            >
              {pdfGenerating ? (
                <>
                  <span className="animate-spin h-3.5 w-3.5 border-2 border-brand-indigo border-t-transparent rounded-full"></span>
                  <span>Generating verified PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-slate-400" />
                  <span>Download Verified Trust Passport</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
