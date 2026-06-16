'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  Lock, 
  User, 
  Briefcase, 
  Building2, 
  Fingerprint, 
  Activity, 
  GraduationCap, 
  AlertTriangle,
  Server
} from 'lucide-react';
import { useJeevanState, UserRole } from '@/lib/db';

// Fallback Users icon component since Lucide sometimes groups it differently
function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

const ROLES = [
  {
    id: 'government' as UserRole,
    name: 'Government Officer',
    desc: 'Welfare allocation monitors, district analytics, and national risk heatmaps.',
    clearance: 'Level 4 Clearance - Secure Admin Access',
    icon: Building2,
    color: 'text-brand-indigo bg-brand-indigo/10 border-brand-indigo/20',
    mockEmail: 'officer@jeevanos.gov.in'
  },
  {
    id: 'ngo' as UserRole,
    name: 'NGO Worker',
    desc: 'Case management registers, beneficiary onboarding, and regional impact tracking.',
    clearance: 'Level 3 Clearance - Regional Operations',
    icon: UsersIcon,
    color: 'text-brand-teal bg-brand-teal/10 border-brand-teal/20',
    mockEmail: 'field@welfare.org'
  },
  {
    id: 'employer' as UserRole,
    name: 'Employer',
    desc: 'Recruitment logs, verified skill matching, and worker trust rating reports.',
    clearance: 'Level 2 Clearance - Industry Partner',
    icon: Briefcase,
    color: 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20',
    mockEmail: 'hiring@infrastructure.co'
  },
  {
    id: 'citizen' as UserRole,
    name: 'Citizen / New User',
    desc: 'Personal profiles, eligible scheme applications, and Trust Passport checks.',
    clearance: 'Level 1 Clearance - Individual Holder',
    icon: Fingerprint,
    color: 'text-slate-350 bg-slate-800/40 border-slate-700/50',
    mockEmail: 'ramesh@citizen.in'
  },
  {
    id: 'school' as UserRole,
    name: 'School Administrator',
    desc: 'Primary enrollment trackers, dropout risks, and scholar logs.',
    clearance: 'Level 2 Clearance - Educational Partner',
    icon: GraduationCap,
    color: 'text-brand-cyan bg-cyan-500/10 border-cyan-500/20',
    mockEmail: 'principal@darbhangaschool.edu'
  },
  {
    id: 'healthcare' as UserRole,
    name: 'Healthcare Worker',
    desc: 'Clinic registries, diagnostic indicators, and card verify systems.',
    clearance: 'Level 2 Clearance - Medical Partner',
    icon: Activity,
    color: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    mockEmail: 'clinic@ayushmanbharat.org'
  }
];


export default function LandingPage() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { login } = useJeevanState();
  
  // Selected login panel sub-state
  const [selectedRole, setSelectedRole] = useState<typeof ROLES[0] | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // V4 OTP states
  const [loginTab, setLoginTab] = useState<'password' | 'otp'>('password');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpCountdown, setOtpCountdown] = useState(0);

  // OTP Countdown timer
  useEffect(() => {
    if (otpCountdown > 0) {
      const timer = setTimeout(() => setOtpCountdown(otpCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpCountdown]);

  // HTML5 Canvas Particle Network Animation (AI Network)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = 650);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = 650;
    };
    window.addEventListener('resize', handleResize);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#0ea5e9' : '#6366f1';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = this.color;
        c.shadowBlur = 6;
        c.shadowColor = this.color;
        c.fill();
        c.shadowBlur = 0;
      }
    }

    const particles: Particle[] = Array.from({ length: 60 }, () => new Particle());

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.12;
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleRequestOtp = () => {
    if (!emailInput) {
      setErrorMsg('Please enter your Access ID email first.');
      return;
    }
    setOtpSent(true);
    setOtpInput('');
    setOtpCountdown(30);
    setErrorMsg('');
    alert(`[JeevanOS secure gateway OTP Dispatched]\nVerification code for ${selectedRole?.name || 'Administrator'} is: 489512`);
  };

  const handleSecureLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (loginTab === 'password') {
      if (!emailInput || !passwordInput) {
        setErrorMsg('All credentials fields are required.');
        return;
      }
    } else {
      if (!emailInput || !otpInput) {
        setErrorMsg('Access email and verification OTP are required.');
        return;
      }
      if (otpInput !== '489512') {
        setErrorMsg('Invalid cryptographic verification OTP.');
        return;
      }
    }

    setLoading(true);
    setErrorMsg('');

    // Simulate cryptographic authorization check
    setTimeout(() => {
      setLoading(false);
      if (selectedRole) {
        login(selectedRole.id);
        router.push('/dashboard');
      }
    }, 1200);
  };

  const handleLaunchJudgeMode = () => {
    // Automatically login as Government Officer for guided presentation
    login('government');
    router.push('/dashboard');
  };

  const handleSelectRoleCard = (roleObj: typeof ROLES[0]) => {
    setSelectedRole(roleObj);
    setEmailInput(roleObj.mockEmail);
    setPasswordInput('••••••••');
    setLoginTab('password');
    setOtpSent(false);
    setOtpInput('');
    setOtpCountdown(0);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-[#02050f] text-slate-100 flex flex-col font-sans overflow-x-hidden relative">
      
      {/* Background Canvas Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <canvas ref={canvasRef} className="opacity-45 w-full" />
      </div>

      {/* Top Bar Navigation */}
      <header className="w-full border-b border-brand-border bg-[#02050f]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8.5 w-8.5 rounded-lg bg-gradient-to-tr from-brand-indigo via-indigo-500 to-brand-teal flex items-center justify-center shadow-lg">
              <span className="font-extrabold text-white text-base tracking-tighter">J</span>
            </div>
            <div>
              <span className="font-bold text-lg tracking-wider text-slate-100">
                Jeevan<span className="text-brand-teal">OS</span>
              </span>
              <span className="text-[10px] font-mono tracking-widest text-brand-indigo block -mt-1 uppercase font-bold">
                National Social Infra
              </span>
            </div>
          </div>

          {/* Secure status badges */}
          <div className="flex items-center gap-4 text-[10px] font-mono">
            <span className="flex items-center gap-1 text-slate-500">
              <Lock className="w-3.5 h-3.5 text-slate-500" /> SECURE TUNNEL
            </span>
            <span className="h-2 w-2 rounded-full bg-brand-emerald animate-pulse"></span>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <main className="max-w-7xl mx-auto px-6 py-12 flex-1 w-full flex flex-col items-center gap-12 relative z-10">
        
        <div className="text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-indigo/30 bg-brand-indigo/5 text-xs text-brand-indigo shadow-inner font-mono">
            <ShieldCheck className="w-4 h-4 text-brand-indigo" />
            GOVERNMENT GRADE SECURITY ENFORCED
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            AI That Ensures No Citizen Is Left Behind
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Predicting vulnerability. Unlocking opportunities. Transforming lives.
          </p>

          {/* Direct presentation trigger */}
          <div className="pt-2 flex justify-center">
            <button
              onClick={handleLaunchJudgeMode}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-indigo-650 font-bold text-xs tracking-wider text-white hover:scale-[1.02] active:scale-[0.99] transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/15"
            >
              <Sparkles className="w-4 h-4 fill-white text-white shrink-0 animate-pulse" />
              LAUNCH JUDGE DEMO MODE
            </button>
          </div>
        </div>

        {/* Roles Access Section */}
        <div className="w-full space-y-6">
          <div className="text-center border-b border-brand-border pb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest font-mono text-slate-400">
              Authorized Access Portal Only
            </h3>
            <p className="text-xs text-slate-500 mt-1">Select your administrative node to sign in.</p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROLES.map((roleObj) => {
              const RoleIcon = roleObj.icon;
              return (
                <div 
                  key={roleObj.id}
                  className="p-5 rounded-2xl border border-brand-border bg-brand-panel flex flex-col justify-between gap-5 hover:border-slate-800 transition-all shadow-inner relative group overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className={`p-2 rounded-xl ${roleObj.color}`}>
                        <RoleIcon className="w-5 h-5 shrink-0" />
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">
                        {roleObj.clearance}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-slate-200 group-hover:text-brand-teal transition-colors">
                      {roleObj.name}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {roleObj.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => handleSelectRoleCard(roleObj)}
                    className="w-full py-2.5 bg-slate-950 border border-brand-border hover:border-slate-500 rounded-xl text-xs font-semibold text-slate-300 transition-colors flex items-center justify-center gap-1 group-hover:bg-slate-900"
                  >
                    <span>Request Login</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Role Login Modal Overlay */}
      {selectedRole && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50">
          <div className="w-full max-w-md p-8 rounded-2xl border border-brand-indigo/30 bg-brand-navy shadow-2xl space-y-6 relative">
            
            <button
              onClick={() => setSelectedRole(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-350 transition-colors"
            >
              <XIcon className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-brand-border pb-4">
              <Lock className="w-6 h-6 text-brand-teal animate-pulse" />
              <div>
                <h3 className="font-extrabold text-sm text-slate-100 font-mono">SECURE_AUTH_GATE</h3>
                <p className="text-[10px] text-slate-500 font-mono uppercase">{selectedRole.clearance}</p>
              </div>
            </div>

            {/* Login Tab Selector */}
            <div className="flex border-b border-brand-border text-xs mb-4">
              <button 
                type="button"
                onClick={() => { setLoginTab('password'); setErrorMsg(''); }}
                className={`flex-1 pb-2 font-mono font-bold text-center border-b-2 transition-all ${
                  loginTab === 'password' ? 'border-brand-teal text-slate-100' : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                PASSWORD MODE
              </button>
              <button 
                type="button"
                onClick={() => { setLoginTab('otp'); setErrorMsg(''); }}
                className={`flex-1 pb-2 font-mono font-bold text-center border-b-2 transition-all ${
                  loginTab === 'otp' ? 'border-brand-teal text-slate-100' : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                SECURE OTP
              </button>
            </div>

            <form onSubmit={handleSecureLogin} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Access ID (Email)</label>
                <input 
                  type="email" 
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-slate-950 text-slate-200 text-xs focus:outline-none focus:border-brand-indigo font-mono"
                  placeholder="admin@jeevanos.gov.in"
                />
              </div>

              {loginTab === 'password' ? (
                /* Password */
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Access Password</label>
                  <input 
                    type="password" 
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-slate-950 text-slate-200 text-xs focus:outline-none focus:border-brand-indigo font-mono"
                    placeholder="••••••••"
                  />
                </div>
              ) : (
                /* OTP Verification */
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase text-slate-500 font-bold block">OTP Verification Code</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      disabled={!otpSent}
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-brand-border bg-slate-950 text-slate-200 text-xs focus:outline-none focus:border-brand-indigo font-mono placeholder-slate-700"
                      placeholder={otpSent ? "Enter 6-digit code" : "Request OTP Code first"}
                    />
                    <button
                      type="button"
                      onClick={handleRequestOtp}
                      disabled={otpCountdown > 0}
                      className="px-4 py-2 bg-slate-900 border border-brand-border hover:border-slate-500 rounded-xl text-xs font-bold text-brand-teal transition-all shrink-0 disabled:opacity-50"
                    >
                      {otpCountdown > 0 ? `Resend (${otpCountdown}s)` : 'Request OTP'}
                    </button>
                  </div>
                  {otpSent && !otpInput && (
                    <span className="text-[9px] text-slate-500 font-mono italic">Secure SMS code dispatched. Verify browser alerts.</span>
                  )}
                </div>
              )}

              {errorMsg && (
                <div className="p-2.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-400 text-xs font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-brand-indigo hover:bg-indigo-700 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow-lg shadow-indigo-500/15 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full"></span>
                    <span>AUTHORIZING CRYPTO TUNNEL...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-white" />
                    <span>VERIFY AUDIT CREDENTIALS</span>
                  </>
                )}
              </button>
            </form>

            {/* V4 Identity Disclosures */}
            <div className="flex items-center justify-between text-[9px] font-mono border-t border-slate-900 pt-3 text-slate-500">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" /> UIDAI/Aadhaar Verified</span>
              <span>Last Login: 2026-06-10 02:14</span>
            </div>

            <div className="text-[9px] text-slate-500 font-mono text-center pt-2 leading-relaxed border-t border-slate-900">
              Authorized access only. System logins generate immutable cryptographic audit logs on national networks.
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full border-t border-brand-border bg-[#02050f] py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-emerald"></span>
            <span className="text-[10px] font-mono text-slate-500">GOVERNMENT INTEL NODE v3.0</span>
          </div>
          <p className="text-[10px] text-slate-500 font-mono">
            &copy; 2026 JEEVANOS CITIZEN SECURITY NETWORK. AUTHORIZED AGENTS ONLY.
          </p>
        </div>
      </footer>
    </div>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
