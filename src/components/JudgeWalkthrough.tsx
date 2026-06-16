'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  ChevronRight, 
  ChevronLeft, 
  HelpCircle, 
  Sparkles, 
  X, 
  Play, 
  Info,
  CheckCircle
} from 'lucide-react';
import { useJeevanState } from '@/lib/db';

const STEPS = [
  {
    title: "1. National Command Hub & RBAC Gateway",
    desc: "JeevanOS features a secure enterprise-grade security architecture with 6 administrative roles, Aadhaar status badges, and OTP authentication dispatches. Let's start at the social intelligence hub as a Government Officer.",
    actionText: "Verify Clearance Level 4",
    route: "/dashboard",
    run: (selectCitizen: any, toggleIntervention: any, clearInterventions: any, login: any) => {
      login('government');
    }
  },
  {
    title: "2. Data Isolation Demo (School Administrator)",
    desc: "Watch the platform demonstrate strict organization-level data isolation. By switching credentials to 'School Admin' for Darbhanga Senior Secondary School, the directory and dashboard isolate data to show only assigned student files and local scholarship pipelines.",
    actionText: "Switch to School Admin (Level 2)",
    route: "/dashboard",
    run: (selectCitizen: any, toggleIntervention: any, clearInterventions: any, login: any) => {
      login('school');
      selectCitizen('sunita-devi');
    }
  },
  {
    title: "3. Data Isolation Demo (Healthcare Worker)",
    desc: "Now switch credentials to 'Healthcare Worker' at Delhi Primary Health Clinic. The records list automatically filters to only show health patient files, Ayushman Bharat card enrollment gaps, and regional clinic audit logs.",
    actionText: "Switch to Clinic Staff (Level 2)",
    route: "/dashboard",
    run: (selectCitizen: any, toggleIntervention: any, clearInterventions: any, login: any) => {
      login('healthcare');
      selectCitizen('ramesh-kumar');
    }
  },
  {
    title: "4. Explainable AI & V2 Passport (NGO Role)",
    desc: "Let's inspect Ramesh's Citizen Intelligence Report under NGO Clearance. The system provides Explainable AI breakdowns for his Trust (48%) and Risk (78%) Scores, displaying exact component weightings. Trust Passport V2 shows verifiable claims linked to Aadhaar/NSDC gateways.",
    actionText: "Inspect Ramesh's Case File",
    route: "/profile",
    run: (selectCitizen: any, toggleIntervention: any, clearInterventions: any, login: any) => {
      login('ngo');
      selectCitizen('ramesh-kumar');
      clearInterventions('ramesh-kumar');
    }
  },
  {
    title: "5. FuturePath AI™ V2 Timelines",
    desc: "Open the FuturePath AI™ Simulator for Ramesh. In V2, we introduce a dynamic 12-month projections timeline displaying milestones (Months 1, 3, 6, 12), projected outcomes, and impact confidence gauges.",
    actionText: "Launch FuturePath Simulator",
    route: "/future-path",
    run: (selectCitizen: any, toggleIntervention: any, clearInterventions: any, login: any) => {
      login('ngo');
      selectCitizen('ramesh-kumar');
      clearInterventions('ramesh-kumar');
    }
  },
  {
    title: "6. What-If Simulation Uplift",
    desc: "Toggle 'Skill Certification' and 'Welfare Benefit Auto-Enrollment' for Ramesh. The simulator dynamically recalculates outcome pathways, and the Month 12 economic confidence index surges from 18% to 92%.",
    actionText: "Deploy Skill & Benefit Support",
    route: "/future-path",
    run: (selectCitizen: any, toggleIntervention: any, clearInterventions: any, login: any) => {
      login('ngo');
      selectCitizen('ramesh-kumar');
      clearInterventions('ramesh-kumar');
      toggleIntervention('ramesh-kumar', 'skill');
      toggleIntervention('ramesh-kumar', 'benefit');
    }
  },
  {
    title: "7. District Risk Map & Access Gate",
    desc: "Review geospatial data layers (Poverty, Employment, Education, Health, Migration). If a user switches to the 'Citizen' role and attempts to access the map, the application blocks access, returning a 403 Forbidden screen.",
    actionText: "Open Map (Govt Clearance)",
    route: "/map",
    run: (selectCitizen: any, toggleIntervention: any, clearInterventions: any, login: any) => {
      login('government');
    }
  }
];

export default function JudgeWalkthrough() {
  const router = useRouter();
  const pathname = usePathname();
  const { selectCitizen, toggleIntervention, clearInterventions, login } = useJeevanState();
  
  const [isOpen, setIsOpen] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    const nextStep = currentStep + 1;
    if (nextStep < STEPS.length) {
      setCurrentStep(nextStep);
      // Run the setup functions
      STEPS[nextStep].run(selectCitizen, toggleIntervention, clearInterventions, login);
      // Route if needed
      if (pathname !== STEPS[nextStep].route) {
        router.push(STEPS[nextStep].route);
      }
    }
  };

  const handlePrev = () => {
    const prevStep = currentStep - 1;
    if (prevStep >= 0) {
      setCurrentStep(prevStep);
      STEPS[prevStep].run(selectCitizen, toggleIntervention, clearInterventions, login);
      if (pathname !== STEPS[prevStep].route) {
        router.push(STEPS[prevStep].route);
      }
    }
  };

  const handleAction = () => {
    STEPS[currentStep].run(selectCitizen, toggleIntervention, clearInterventions, login);
    if (pathname !== STEPS[currentStep].route) {
      router.push(STEPS[currentStep].route);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-12 px-4 rounded-full bg-gradient-to-r from-brand-indigo to-indigo-650 text-white font-bold text-xs tracking-wider shadow-lg shadow-indigo-500/20 hover:scale-[1.03] transition-all flex items-center gap-2 z-50 animate-bounce"
      >
        <Sparkles className="w-4 h-4 fill-white" />
        LAUNCH JUDGE MODE
      </button>
    );
  }

  return (
    <div className="w-full mb-6 p-4 rounded-2xl border border-brand-indigo/30 bg-gradient-to-r from-brand-indigo/10 via-indigo-950/20 to-brand-teal/5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl shadow-indigo-500/5 relative overflow-hidden">
      {/* Decorative accent lines */}
      <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-brand-indigo to-brand-teal" />

      {/* Slide Content */}
      <div className="flex-1 space-y-1.5 pl-3">
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-brand-indigo/20 border border-brand-indigo/30 text-brand-indigo font-bold">
            JUDGE DEMO MODE
          </span>
          <h4 className="font-bold text-slate-100 text-sm">{STEPS[currentStep].title}</h4>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed max-w-4xl">
          {STEPS[currentStep].desc}
        </p>
      </div>

      {/* Action triggers */}
      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <button
          onClick={handleAction}
          className="px-3.5 py-1.5 text-[11px] font-bold bg-slate-900 border border-brand-border hover:border-slate-500 text-brand-teal rounded-lg transition-colors flex items-center gap-1.5 shadow"
        >
          <Play className="w-3 h-3 fill-brand-teal text-brand-teal shrink-0" />
          {STEPS[currentStep].actionText}
        </button>

        {/* Navigation buttons */}
        <div className="flex items-center gap-1 bg-slate-950/40 border border-brand-border p-1 rounded-lg">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="p-1 text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[10px] font-mono font-bold text-slate-400 px-2">
            {currentStep + 1} / {STEPS.length}
          </span>
          <button
            onClick={handleNext}
            disabled={currentStep === STEPS.length - 1}
            className="p-1 text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Close */}
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 text-slate-500 hover:text-slate-350 transition-colors"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>
    </div>
  );
}
