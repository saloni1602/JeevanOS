'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { 
  Bell, 
  Search, 
  Terminal, 
  ShieldAlert,
  Server,
  Lock,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Database,
  MapPin,
  Clock,
  Eye,
  CheckSquare,
  UserCheck
} from 'lucide-react';
import { useJeevanState, getDashboardSummary, getSimulatedCitizen } from '@/lib/db';

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { 
    role, 
    organization,
    logout, 
    activeId, 
    activeInterventions, 
    notifications, 
    readNotification, 
    readAllNotifications, 
    auditLogs 
  } = useJeevanState();

  const summary = getDashboardSummary();
  const activeCitizen = getSimulatedCitizen(activeId, activeInterventions);

  const [time, setTime] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAuditLogs, setShowAuditLogs] = useState(false);

  // V4 Session countdown timer (15 minutes)
  const [sessionTimeout, setSessionTimeout] = useState(900);

  useEffect(() => {
    if (sessionTimeout > 0) {
      const timer = setInterval(() => {
        setSessionTimeout(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      logout();
      router.push('/');
    }
  }, [sessionTimeout, logout, router]);

  // Reset timeout on page changes
  useEffect(() => {
    setSessionTimeout(900);
  }, [pathname]);

  const formatSessionTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Live ticking clock
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTime(d.toISOString().replace('T', ' ').substring(0, 19));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate unread count
  const unreadCount = notifications.filter(n => !n.read).length;

  // Enforce session access check
  if (role === null) {
    return (
      <div className="min-h-screen bg-[#02050f] flex items-center justify-center p-6 text-slate-100 font-sans relative">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-md w-full p-8 rounded-2xl border border-rose-500/30 bg-brand-panel backdrop-blur-md shadow-2xl shadow-rose-950/10 space-y-6 text-center z-10 glass-panel">
          <div className="h-16 w-16 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto text-rose-500 animate-pulse">
            <Lock className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-rose-400 font-bold uppercase tracking-widest block">
              Session Restricted
            </span>
            <h3 className="text-xl font-bold text-slate-100">Confidential Portal Locked</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cryptographic session credentials not resolved on national social intelligence gateways. Access is locked.
            </p>
          </div>

          <button
            onClick={() => router.push('/')}
            className="w-full py-3 bg-slate-900 border border-brand-border hover:border-slate-500 rounded-xl text-xs font-bold text-slate-200 transition-colors flex items-center justify-center gap-2"
          >
            <span>Return to Login Tunnel</span>
            <ArrowRight className="w-4 h-4 text-slate-450" />
          </button>
        </div>
      </div>
    );
  }

  // Get display string for active role
  const getRoleName = () => {
    switch (role) {
      case 'government': return 'Govt Officer';
      case 'ngo': return 'NGO Operator';
      case 'employer': return 'Partner Employer';
      case 'citizen': return 'Citizen Partner';
      case 'school': return 'School Admin';
      case 'healthcare': return 'Medical Staff';
      default: return 'User';
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Command Window */}
      <div className="flex-1 pl-72 flex flex-col min-h-screen">
        
        {/* Top Command Bar Header */}
        <header className="h-16 border-b border-brand-border bg-brand-navy/60 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-40">
          
          {/* Header Left Search / Indicator */}
          <div className="flex items-center gap-4 w-1/3">
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Lookup database records..."
                className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-950/60 border border-brand-border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none"
              />
            </div>

            {/* Current Selected District display */}
            <div className="hidden lg:flex items-center gap-1.5 text-[10px] font-mono text-slate-400 bg-slate-950/40 border border-slate-900 px-3 py-1.5 rounded-lg shrink-0">
              <MapPin className="w-3.5 h-3.5 text-brand-teal" />
              <span>DISTRICT: {activeCitizen.district.toUpperCase()}</span>
            </div>
          </div>

          {/* Header Right Controls */}
          <div className="flex items-center gap-6">
            
            {/* Quick stats indicators */}
            <div className="hidden xl:flex items-center gap-4 text-xs font-mono border-r border-brand-border pr-6">
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-slate-500">ORGANIZATION</span>
                <span className="text-slate-300 font-bold text-[10px] max-w-[130px] truncate" title={organization}>{organization}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-slate-500">ACTIVE_TARGET</span>
                <span className="text-brand-teal font-bold truncate max-w-[125px] flex items-center gap-1">
                  {activeCitizen.name} <span className="text-[8px] text-slate-500">({activeCitizen.jeevanId.split('-')[3] || activeCitizen.id.substring(0,4)})</span>
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-slate-500">CLEARANCE_LEVEL</span>
                <span className="text-slate-300 font-bold uppercase text-[10px] flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-brand-emerald" /> {getRoleName()}
                </span>
              </div>
            </div>

            {/* Audit Logs Toggler */}
            <button 
              onClick={() => setShowAuditLogs(!showAuditLogs)}
              className={`h-9 w-9 rounded-lg border flex items-center justify-center transition-colors text-slate-400 hover:text-slate-200 relative ${
                showAuditLogs ? 'bg-slate-900 border-slate-700' : 'border-brand-border hover:bg-slate-900/50'
              }`}
              title="Audit Logs Console"
            >
              <Terminal className="w-4.5 h-4.5" />
            </button>

            {/* Notifications Dropdown button */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`h-9 w-9 rounded-lg border flex items-center justify-center transition-colors text-slate-400 hover:text-slate-200 relative ${
                  showNotifications ? 'bg-slate-900 border-slate-700' : 'border-brand-border hover:bg-slate-900/50'
                }`}
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-rose-500 text-white font-mono text-[9px] font-bold flex items-center justify-center shadow-lg border border-slate-950">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Ticking Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-brand-border bg-brand-navy shadow-2xl p-4 space-y-3 z-50">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2.5">
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Welfare Feed Alerts</span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={readAllNotifications}
                        className="text-[9px] text-brand-indigo hover:text-indigo-400 underline font-semibold font-mono"
                      >
                        Read All
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id}
                        onClick={() => readNotification(notif.id)}
                        className={`p-3 rounded-xl border text-xs cursor-pointer flex flex-col gap-1 transition-all ${
                          notif.read 
                            ? 'bg-slate-950/20 border-slate-900 opacity-60'
                            : 'bg-slate-950/60 border-brand-indigo/30 shadow'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${
                            notif.priority === 'High' ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-900 text-slate-450'
                          }`}>
                            {notif.priority}
                          </span>
                          <span className="text-[8px] text-slate-500 font-mono">{notif.timestamp}</span>
                        </div>
                        <p className="text-slate-200 leading-normal">{notif.title}</p>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <div className="text-center py-6 text-xs text-slate-500 font-mono">
                        NO NOTIFICATIONS
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Time Ticker & Session Timer */}
            <div className="flex items-center gap-2">
              <div className="text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg shrink-0" title="Session automatically terminates after 15 minutes of inactivity.">
                TIMEOUT: {formatSessionTime(sessionTimeout)}
              </div>
              <div className="text-xs font-mono text-slate-400 bg-slate-950/60 border border-brand-border px-3.5 py-1.5 rounded-lg shrink-0">
                {time || "2026-06-10 02:08:15"}
              </div>
            </div>

            {/* Logout/Profile Button */}
            <button 
              onClick={logout}
              className="px-3.5 py-1.5 rounded-xl border border-brand-border bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-white text-xs font-bold font-mono transition-colors shadow-inner"
              title="Terminate Secure Session"
            >
              LOGOUT
            </button>

          </div>
        </header>

        {/* Audit Logs Sidebar Console drawer */}
        {showAuditLogs && (
          <div className="fixed top-16 right-0 bottom-0 w-80 bg-brand-navy border-l border-brand-border p-5 z-40 flex flex-col justify-between shadow-2xl glass-panel animate-fade-in">
            <div className="space-y-4 flex-1 overflow-y-auto pr-1">
              <div className="flex justify-between items-center border-b border-brand-border pb-3">
                <h3 className="font-bold text-xs uppercase tracking-wider text-brand-indigo flex items-center gap-2">
                  <Database className="w-4 h-4 text-brand-indigo" />
                  Audit logs Registry
                </h3>
                <button 
                  onClick={() => setShowAuditLogs(false)}
                  className="text-[10px] text-slate-500 hover:text-slate-350 font-mono"
                >
                  [CLOSE]
                </button>
              </div>

              <div className="space-y-3.5 font-mono text-[10px] text-slate-300 leading-normal">
                {auditLogs.map((log) => (
                  <div key={log.id} className="p-2.5 rounded-lg border border-slate-900 bg-slate-950/60 space-y-1">
                    <div className="flex justify-between items-center text-slate-500">
                      <span>[{log.action}]</span>
                      <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {log.timestamp.split(' ')[1]}</span>
                    </div>
                    <p className="text-slate-200">{log.details}</p>
                    <span className="text-[8px] text-brand-teal uppercase font-bold block">BY: {log.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[8px] font-mono text-slate-500 pt-4 border-t border-slate-900 uppercase">
              Audit logs are cryptographically sealed.
            </div>
          </div>
        )}

        {/* Console Workspace Content */}
        <main className={`flex-1 p-8 overflow-y-auto transition-all ${showAuditLogs ? 'pr-96' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
