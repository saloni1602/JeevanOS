'use client';

import React, { useState } from 'react';
import { 
  Map, 
  Filter, 
  MapPin, 
  TrendingUp, 
  Building2, 
  GraduationCap, 
  Activity, 
  Coins, 
  ChevronRight,
  Info,
  Globe2,
  Lock
} from 'lucide-react';
import Link from 'next/link';
import { useJeevanState, getDistrictIntelligenceData, getInfrastructureCounts } from '@/lib/db';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis,
  ResponsiveContainer 
} from 'recharts';

export default function MapPage() {
  const { role } = useJeevanState();
  const districts = getDistrictIntelligenceData();
  const infraGlobal = getInfrastructureCounts();
  
  // Dropdown filter states
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState<'poverty' | 'employment' | 'education' | 'healthcare' | 'migration'>('poverty');
  const [activeDistrictName, setActiveDistrictName] = useState<string>('Patna');

  const states = ['All', 'Bihar', 'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Karnataka', 'Tamil Nadu'];
  const activeDistrict = districts.find(d => d.name === activeDistrictName) || districts[0];

  const indexes = [
    { id: 'poverty', name: 'Poverty Index', icon: Coins, color: 'text-amber-500', fill: '#f59e0b' },
    { id: 'employment', name: 'Employment Index', icon: TrendingUp, color: 'text-brand-emerald', fill: '#10b981' },
    { id: 'education', name: 'Education Index', icon: GraduationCap, color: 'text-brand-indigo', fill: '#6366f1' },
    { id: 'healthcare', name: 'Healthcare Access Index', icon: Activity, color: 'text-brand-teal', fill: '#0ea5e9' },
    { id: 'migration', name: 'Migration Risk Index', icon: Globe2, color: 'text-purple-500', fill: '#a855f7' }
  ];

  // Radar chart alignment data
  const radarData = [
    { subject: 'Poverty Index', value: activeDistrict.povertyRate, fullMark: 100 },
    { subject: 'Education Index', value: 100 - activeDistrict.dropoutRate, fullMark: 100 },
    { subject: 'Health Index', value: 100 - activeDistrict.healthGap, fullMark: 100 },
    { subject: 'Employment Index', value: 100 - Math.round(activeDistrict.povertyRate * 1.1), fullMark: 100 },
    { subject: 'Stability Index', value: 100 - activeDistrict.riskScore, fullMark: 100 }
  ];

  // Filter nodes
  const filteredDistricts = districts.filter(d => {
    return selectedState === 'All' || d.state === selectedState;
  });

  const getCoordinates = (name: string) => {
    switch (name) {
      case 'Patna': return { x: 220, y: 210 };
      case 'Gaya': return { x: 225, y: 228 };
      case 'Darbhanga': return { x: 236, y: 198 };
      case 'Lucknow': return { x: 180, y: 180 };
      case 'Kanpur': return { x: 168, y: 192 };
      case 'Bahraich': return { x: 172, y: 165 };
      case 'Ahmedabad': return { x: 90, y: 260 };
      case 'Jaipur': return { x: 110, y: 210 };
      case 'Bengaluru': return { x: 130, y: 410 };
      case 'Chennai': return { x: 145, y: 440 };
      default: return { x: 250, y: 250 };
    }
  };

  const getHotspotColor = (d: typeof districts[0]) => {
    let val = 0;
    if (selectedIndex === 'poverty') val = d.povertyRate;
    else if (selectedIndex === 'employment') val = Math.round(d.povertyRate * 1.1);
    else if (selectedIndex === 'education') val = d.dropoutRate;
    else if (selectedIndex === 'healthcare') val = d.healthGap;
    else val = d.riskScore - 10;

    if (val >= 40) return 'fill-rose-500 stroke-rose-400 shadow-rose-500/20';
    if (val >= 25) return 'fill-amber-500 stroke-amber-400 shadow-amber-500/20';
    return 'fill-brand-teal stroke-brand-teal shadow-brand-teal/20';
  };

  // Enforce Map access check for Citizens
  if (role === 'citizen') {
    return (
      <div className="min-h-[400px] flex items-center justify-center p-6 text-slate-100 font-sans relative">
        <div className="max-w-md w-full p-8 rounded-2xl border border-rose-500/20 bg-brand-panel backdrop-blur-md shadow-2xl space-y-6 text-center glass-panel">
          <div className="h-14 w-14 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto text-rose-500 animate-pulse">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-widest block">Access Restricted</span>
            <h3 className="text-lg font-bold text-slate-100">Level 3 Security Clearance Required</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              Geospatial intelligence indexes and regional poverty clusters are only viewable by officers and NGO case supervisors.
            </p>
          </div>
          <Link href="/dashboard" className="px-5 py-2.5 bg-slate-900 border border-brand-border hover:border-slate-500 rounded-xl text-xs font-semibold text-slate-300 transition-all flex items-center justify-center gap-1.5 self-center">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-wide">
          District Intelligence & Risk Mapping
        </h2>
        <p className="text-slate-400 text-sm">
          Interactive Geospatial Command Center. Mapped against authentic state boundary indices.
        </p>
      </div>

      {/* Control Filters Panel */}
      <div className="p-4 rounded-2xl border border-brand-border bg-brand-panel flex flex-wrap items-center justify-between gap-4 glass-panel">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          {/* State Selector */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Filter State</span>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-slate-950 border border-brand-border text-slate-200 focus:outline-none focus:border-brand-indigo min-w-[130px]"
            >
              {states.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Index Selector */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Index Layer</span>
            <select
              value={selectedIndex}
              onChange={(e) => setSelectedIndex(e.target.value as any)}
              className="px-3.5 py-2 rounded-xl bg-slate-950 border border-brand-border text-slate-200 focus:outline-none focus:border-brand-indigo min-w-[160px]"
            >
              {indexes.map((ind) => (
                <option key={ind.id} value={ind.id}>{ind.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected Hub */}
        <div className="text-xs text-right bg-slate-950/40 border border-slate-900 px-4 py-2 rounded-xl">
          <span className="text-[9px] uppercase font-mono text-slate-500 block">Selected Hub</span>
          <span className="font-bold text-slate-250 flex items-center gap-1.5 justify-end">
            <MapPin className="w-3.5 h-3.5 text-brand-teal" />
            {activeDistrict.name} ({activeDistrict.state})
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        
        {/* Left Side: Map Console (col-span-3) */}
        <div className="xl:col-span-3 p-6 rounded-2xl border border-brand-border bg-brand-panel glass-panel flex flex-col justify-between aspect-[4/3] min-h-[500px] relative overflow-hidden">
          
          <div className="absolute top-6 left-6 z-10 bg-slate-950/60 border border-brand-border p-3.5 rounded-xl backdrop-blur-sm">
            <span className="text-[9px] font-mono text-slate-500 uppercase">Active Index Layer</span>
            <h4 className="font-bold text-xs text-slate-200 uppercase tracking-wide">
              {indexes.find(i => i.id === selectedIndex)?.name} Hotspots
            </h4>
          </div>

          <div className="flex-1 w-full flex items-center justify-center relative mt-6">
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <svg 
              className="w-11/12 h-5/6 max-w-full text-slate-800" 
              viewBox="0 0 500 520" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
            >
              <path 
                d="M190,40 L240,60 L290,50 L340,70 L340,110 L310,130 L380,180 L420,160 L450,210 L380,240 L350,220 L310,260 L270,300 L240,320 L220,380 L200,430 L220,490 L160,450 L110,400 L90,320 L100,280 L70,260 L40,240 L20,200 L40,180 L90,160 L120,110 L150,70 Z" 
                fill="#070c20" 
                stroke="#1e293b" 
                strokeWidth="2"
              />

              <g stroke="rgba(99, 102, 241, 0.12)" strokeWidth="0.75" strokeDasharray="3 3">
                <line x1="220" y1="210" x2="225" y2="228" />
                <line x1="220" y1="210" x2="236" y2="198" />
                <line x1="180" y1="180" x2="168" y2="192" />
                <line x1="180" y1="180" x2="172" y2="165" />
              </g>

              {filteredDistricts.map((d) => {
                const { x, y } = getCoordinates(d.name);
                const isSelected = d.name === activeDistrictName;
                const colorClass = getHotspotColor(d);

                return (
                  <g key={d.name} className="cursor-pointer group" onClick={() => setActiveDistrictName(d.name)}>
                    <circle 
                      cx={x} 
                      cy={y} 
                      r={isSelected ? 16 : 8} 
                      fill="transparent" 
                      stroke="currentColor" 
                      className={`${colorClass.split(' ')[1]} opacity-25 animate-pulse`}
                    />
                    <circle 
                      cx={x} 
                      cy={y} 
                      r={isSelected ? 7 : 5} 
                      className={`${colorClass} transition-all duration-300`}
                    />
                    <text 
                      x={x + 10} 
                      y={y + 4} 
                      fill="#94a3b8" 
                      fontSize="9" 
                      fontFamily="monospace"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      className="opacity-75 group-hover:opacity-100"
                    >
                      {d.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-900 pt-4">
            <span>LAYERS ACTIVE: {filteredDistricts.length} HUBS MAPS PLOTTED</span>
            <span>SECURE COMMAND CENTER</span>
          </div>
        </div>

        {/* Right Side: Radar & Resources */}
        <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel flex flex-col gap-6 glass-panel justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1.5 border-b border-brand-border pb-3">
              <Globe2 className="w-4.5 h-4.5 text-brand-teal" />
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider">
                {activeDistrict.name} District Gaps
              </h3>
            </div>

            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#1e293b" />
                  <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={8.5} />
                  <Radar 
                    name={activeDistrict.name} 
                    dataKey="value" 
                    stroke={indexes.find(i => i.id === selectedIndex)?.fill || '#0ea5e9'} 
                    fill={indexes.find(i => i.id === selectedIndex)?.fill || '#0ea5e9'} 
                    fillOpacity={0.25} 
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold font-mono">
              Welfare Assets in District
            </span>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2 bg-slate-950 rounded-lg border border-slate-900">
                <Building2 className="w-4 h-4 text-brand-indigo mx-auto mb-1" />
                <span className="text-sm font-bold text-slate-200 font-mono">
                  {Math.round(infraGlobal.ngosCount * (activeDistrict.povertyRate / 40))}
                </span>
                <p className="text-[8px] uppercase tracking-wider text-slate-500 mt-0.5 font-mono">NGOs</p>
              </div>

              <div className="p-2 bg-slate-950 rounded-lg border border-slate-900">
                <GraduationCap className="w-4 h-4 text-brand-teal mx-auto mb-1" />
                <span className="text-sm font-bold text-slate-200 font-mono">
                  {Math.round(infraGlobal.schoolsCount * (activeDistrict.povertyRate / 45))}
                </span>
                <p className="text-[8px] uppercase tracking-wider text-slate-500 mt-0.5 font-mono">Schools</p>
              </div>

              <div className="p-2 bg-slate-950 rounded-lg border border-slate-900">
                <Activity className="w-4 h-4 text-rose-500 mx-auto mb-1" />
                <span className="text-sm font-bold text-slate-200 font-mono">
                  {Math.round(infraGlobal.hospitalsCount * (activeDistrict.povertyRate / 50))}
                </span>
                <p className="text-[8px] uppercase tracking-wider text-slate-500 mt-0.5 font-mono">Clinics</p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-brand-border text-xs flex justify-between items-center text-slate-300 hover:text-slate-100 hover:border-slate-500 transition-colors cursor-pointer group">
            <span className="font-semibold">Deploy regional resource pack</span>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </div>

        </div>

      </div>
    </div>
  );
}
