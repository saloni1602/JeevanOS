'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Sparkles, 
  Languages, 
  ArrowRight,
  Briefcase,
  Coins,
  Activity,
  UserCheck
} from 'lucide-react';
import { getJobs, getSchemes, getCitizen } from '@/lib/db';

const LANGUAGES = [
  { code: 'en-IN', name: 'English', greeting: 'Hello, how can I help you today?', processing: 'Processing query via Gemini...' },
  { code: 'hi-IN', name: 'Hindi (हिंदी)', greeting: 'नमस्कार, मैं आपकी क्या सहायता कर सकती हूँ?', processing: 'जेमिनी द्वारा क्वेरी संसाधित की जा रही है...' },
  { code: 'bn-IN', name: 'Bengali (বাংলা)', greeting: 'নমস্কার, আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?', processing: 'জেমিনি দ্বারা কুয়েরি প্রক্রিয়া করা হচ্ছে...' },
  { code: 'ta-IN', name: 'Tamil (தமிழ்)', greeting: 'வணக்கம், இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?', processing: 'ஜெமினி மூலம் கேள்வி செயலாக்கப்படுக்கிறது...' },
  { code: 'te-IN', name: 'Telugu (తెలుగు)', greeting: 'నమస్కారం, ఈరోజు నేను మీకు ఎలా సహాయపడగలను?', processing: 'జెమిని ద్వారా ప్రాసెస్ చేయబడుతోంది...' },
  { code: 'mr-IN', name: 'Marathi (मराठी)', greeting: 'नमस्कार, आज मी तुम्हाला कशी मदत करू शकते?', processing: 'जेमिनीद्वारे क्वेरीवर प्रक्रिया केली जात आहे...' }
];

const PRESETS: { [key: string]: { [key: string]: { transcript: string; reply: string; matchType: 'job' | 'scheme' | 'health'; matchId: string } } } = {
  'en-IN': {
    work: { 
      transcript: "I need work.", 
      reply: "Understood. I have evaluated your skills. Based on your construction experience, you match as an Assistant Site Supervisor at L&T Construction. I will queue this up on your Opportunity list.",
      matchType: 'job',
      matchId: 'job-1'
    },
    school: { 
      transcript: "My daughter left school.", 
      reply: "Evaluating dropout risk. I've found an eligibility match for the Ladli Laxmi scholarship program and registered a ticket with our local partner NGO school to assist with re-enrollment.",
      matchType: 'scheme',
      matchId: 'pm-svanidhi' // stand-in
    },
    health: { 
      transcript: "I need medical help.", 
      reply: "Evaluating health distress parameters. You are eligible for Ayushman Bharat PM-JAY. This will unlock 5 Lakhs in free hospitalization cover. I have prepared the digital application card for you.",
      matchType: 'health',
      matchId: 'ayushman-bharat'
    }
  },
  'hi-IN': {
    work: { 
      transcript: "मुझे काम चाहिए।", 
      reply: "समझ गई। आपके निर्माण कौशल के आधार पर, आप L&T कंस्ट्रक्शन में सहायक साइट पर्यवेक्षक के रूप में मेल खाते हैं। मैंने इसे आपके अवसर योजना में जोड़ दिया है।",
      matchType: 'job',
      matchId: 'job-1'
    },
    school: { 
      transcript: "मेरी बेटी ने स्कूल छोड़ दिया।", 
      reply: "शिक्षा ड्रॉपआउट जोखिम का विश्लेषण किया जा रहा है। मुझे लाडली लक्ष्मी छात्रवृत्ति कार्यक्रम के लिए पात्रता मिली है और पुनः नामांकन के लिए स्थानीय एनजीओ स्कूल को सूचित किया है।",
      matchType: 'scheme',
      matchId: 'pm-svanidhi'
    },
    health: { 
      transcript: "मुझे इलाज के लिए मदद चाहिए।", 
      reply: "स्वास्थ्य जोखिम का मूल्यांकन किया गया। आप आयुष्मान भारत PM-JAY के लिए पात्र हैं, जो ₹5 लाख का अस्पताल बीमा प्रदान करता है। मैंने डिजिटल आवेदन तैयार कर दिया है।",
      matchType: 'health',
      matchId: 'ayushman-bharat'
    }
  }
};

export default function VoicePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeLang, setActiveLang] = useState(LANGUAGES[0]);
  const [isListening, setIsListening] = useState(false);
  const [transcribingText, setTranscribingText] = useState('');
  const [aiResponseText, setAiResponseText] = useState(activeLang.greeting);
  const [processing, setProcessing] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  
  // Results panel container
  const [matchedResource, setMatchedResource] = useState<{ type: 'job' | 'scheme' | 'health'; id: string } | null>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        
        rec.onstart = () => {
          setIsListening(true);
          setTranscribingText('Listening...');
          setMatchedResource(null);
        };
        
        rec.onresult = (event: any) => {
          const text = event.results[0][0].transcript;
          processVoiceQuery(text);
        };
        
        rec.onerror = (e: any) => {
          console.error(e);
          setIsListening(false);
          setTranscribingText('');
        };
        
        rec.onend = () => {
          setIsListening(false);
        };
        
        setRecognition(rec);
      }
    }
  }, [activeLang]);

  // Update greeting when language changes
  useEffect(() => {
    setAiResponseText(activeLang.greeting);
    setMatchedResource(null);
    setTranscribingText('');
  }, [activeLang]);

  // Canvas waveform effect loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = 400);
    let height = (canvas.height = 100);
    let phase = 0;

    const drawWave = () => {
      ctx.clearRect(0, 0, width, height);
      
      if (isListening || processing) {
        ctx.lineWidth = 2.5;
        ctx.shadowBlur = 10;
        
        // Draw 3 wave lines with shifting phase/alpha
        for (let i = 0; i < 3; i++) {
          const alpha = 1 - i * 0.3;
          const amp = isListening ? (40 + Math.sin(phase * 2) * 15) : 12;
          const freq = 0.015 + i * 0.005;
          ctx.strokeStyle = i === 0 ? '#0ea5e9' : i === 1 ? '#6366f1' : '#10b981';
          ctx.shadowColor = ctx.strokeStyle;
          
          ctx.beginPath();
          for (let x = 0; x < width; x++) {
            const y = height / 2 + Math.sin(x * freq + phase + i) * amp * Math.sin(x * Math.PI / width);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        
        phase += isListening ? 0.15 : 0.04;
      } else {
        // Flat center line
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
        ctx.lineWidth = 1;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();
      }

      animFrame = requestAnimationFrame(drawWave);
    };

    drawWave();
    return () => cancelAnimationFrame(animFrame);
  }, [isListening, processing]);

  // Text-To-Speech reader function
  const speakAloud = (text: string) => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      // Cancel previous voices
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = activeLang.code;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startVoiceInput = () => {
    if (recognition) {
      recognition.lang = activeLang.code;
      recognition.start();
    } else {
      // Toggle mock state if Web Speech API unsupported
      setIsListening(true);
      setTranscribingText("Listening (Demo Mode)...");
      setMatchedResource(null);
    }
  };

  // Processing text queries
  const processVoiceQuery = (queryText: string) => {
    setIsListening(false);
    setTranscribingText(`"${queryText}"`);
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      
      // Look up pre-coded trees based on English/Hindi matches
      let matchedReply = "I have recorded your request. The Social Command Center is evaluating your profile dependencies.";
      let resourceMatch: any = null;

      // Simple keyword matcher
      const normText = queryText.toLowerCase();
      if (normText.includes('work') || normText.includes('job') || normText.includes('काम') || normText.includes('नौकरी')) {
        matchedReply = activeLang.code.startsWith('hi') 
          ? PRESETS['hi-IN'].work.reply 
          : PRESETS['en-IN'].work.reply;
        resourceMatch = { type: 'job', id: 'job-1' };
      } else if (normText.includes('school') || normText.includes('daughter') || normText.includes('बेटी') || normText.includes('स्कूल')) {
        matchedReply = activeLang.code.startsWith('hi') 
          ? PRESETS['hi-IN'].school.reply 
          : PRESETS['en-IN'].school.reply;
        resourceMatch = { type: 'scheme', id: 'pm-svanidhi' };
      } else if (normText.includes('medical') || normText.includes('hospital') || normText.includes('इलाज') || normText.includes('डॉक्टर') || normText.includes('हेल्थ')) {
        matchedReply = activeLang.code.startsWith('hi') 
          ? PRESETS['hi-IN'].health.reply 
          : PRESETS['en-IN'].health.reply;
        resourceMatch = { type: 'scheme', id: 'ayushman-bharat' };
      }

      setAiResponseText(matchedReply);
      setMatchedResource(resourceMatch);
      speakAloud(matchedReply);
    }, 1500);
  };

  // Click handler for preset queries
  const triggerPreset = (key: 'work' | 'school' | 'health') => {
    // Falls back to English presets if Hindi equivalent not loaded
    const p = PRESETS[activeLang.code.startsWith('hi') ? 'hi-IN' : 'en-IN']?.[key] || PRESETS['en-IN'][key];
    processVoiceQuery(p.transcript);
  };

  // Renders the resolved resource recommendation cards
  const renderRecommendationCard = () => {
    if (!matchedResource) return null;

    if (matchedResource.type === 'job') {
      const job = getJobs().find(j => j.id === matchedResource.id);
      if (!job) return null;
      return (
        <div className="p-5 rounded-2xl border border-brand-emerald/20 bg-brand-emerald/5 flex flex-col gap-3 max-w-md animate-fade-in">
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald font-bold">
              MATCHED CAREER
            </span>
            <span className="text-xs font-mono font-bold text-slate-400">95% Match</span>
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-200">{job.title}</h4>
            <p className="text-xs text-slate-400 font-mono">{job.company} • {job.location}</p>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-900 pt-2">{job.description}</p>
          <div className="flex justify-between items-center text-xs mt-2">
            <span className="font-mono text-brand-emerald font-bold">{job.salary}</span>
            <span className="text-brand-indigo font-bold flex items-center gap-1">Apply Auto-eligibility <ArrowRight className="w-3.5 h-3.5" /></span>
          </div>
        </div>
      );
    }

    if (matchedResource.type === 'scheme' || matchedResource.type === 'health') {
      const scheme = getSchemes().find(s => s.id === matchedResource.id);
      if (!scheme) return null;
      return (
        <div className="p-5 rounded-2xl border border-brand-teal/20 bg-brand-teal/5 flex flex-col gap-3 max-w-md animate-fade-in">
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-brand-teal/10 border border-brand-teal/20 text-brand-teal font-bold">
              MATCHED SCHEME
            </span>
            <span className="text-xs font-mono font-bold text-slate-400">Auto-Eligible</span>
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-200">{scheme.name}</h4>
            <p className="text-[10px] text-slate-500 font-mono">{scheme.ministry}</p>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-900 pt-2">{scheme.benefits}</p>
          <div className="space-y-1.5 mt-1 text-xs">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold font-mono">Required Documents</span>
            <div className="flex flex-wrap gap-1">
              {scheme.requiredDocuments.map((doc, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-slate-900 border border-brand-border text-[9px] text-slate-400">
                  {doc}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Multilingual Voice Companion
          </h2>
          <p className="text-slate-400 text-sm">
            AI Speech Terminal. Evaluating conversational queries via natural language filters.
          </p>
        </div>

        {/* Language selector */}
        <div className="flex items-center gap-2.5 bg-slate-950/40 border border-brand-border px-3 py-1.5 rounded-xl">
          <Languages className="w-4.5 h-4.5 text-brand-teal" />
          <select
            value={activeLang.code}
            onChange={(e) => setActiveLang(LANGUAGES.find(l => l.code === e.target.value) || LANGUAGES[0])}
            className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none border-none cursor-pointer"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code} className="bg-brand-navy text-slate-200">
                {l.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Console split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left Side: Mic UI & Waveform */}
        <div className="p-8 rounded-2xl border border-brand-border bg-brand-panel flex flex-col items-center text-center space-y-6 glass-panel relative overflow-hidden">
          
          <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono font-bold">
            Gemini Speech Gateway
          </span>

          {/* Large Mic Toggle Button */}
          <button
            onClick={isListening ? () => setIsListening(false) : startVoiceInput}
            className={`h-28 w-28 rounded-full flex items-center justify-center transition-all duration-300 relative ${
              isListening 
                ? 'bg-red-500/10 border-2 border-red-500 shadow-lg shadow-red-500/20' 
                : 'bg-brand-indigo/10 border-2 border-brand-indigo/30 hover:border-brand-indigo shadow-lg shadow-indigo-500/5'
            }`}
          >
            {isListening ? (
              <Mic className="w-10 h-10 text-red-500 animate-pulse" />
            ) : (
              <Mic className="w-10 h-10 text-brand-indigo hover:scale-105 transition-transform" />
            )}
            
            {/* Outer rings when listening */}
            {isListening && (
              <span className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-25"></span>
            )}
          </button>

          {/* Canvas wave line */}
          <canvas ref={canvasRef} className="w-full max-w-[300px] h-20" />

          {/* Preset trigger prompts */}
          <div className="w-full space-y-2 border-t border-slate-900 pt-6">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono block mb-2">
              Preset Test Queries
            </span>
            
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => triggerPreset('work')}
                className="px-4 py-2 rounded-xl border border-slate-900 bg-slate-950/60 text-xs text-slate-400 hover:text-slate-200 hover:border-slate-800 transition-colors text-center"
              >
                "{activeLang.code.startsWith('hi') ? PRESETS['hi-IN'].work.transcript : PRESETS['en-IN'].work.transcript}"
              </button>
              <button 
                onClick={() => triggerPreset('school')}
                className="px-4 py-2 rounded-xl border border-slate-900 bg-slate-950/60 text-xs text-slate-400 hover:text-slate-200 hover:border-slate-800 transition-colors text-center"
              >
                "{activeLang.code.startsWith('hi') ? PRESETS['hi-IN'].school.transcript : PRESETS['en-IN'].school.transcript}"
              </button>
              <button 
                onClick={() => triggerPreset('health')}
                className="px-4 py-2 rounded-xl border border-slate-900 bg-slate-950/60 text-xs text-slate-400 hover:text-slate-200 hover:border-slate-800 transition-colors text-center"
              >
                "{activeLang.code.startsWith('hi') ? PRESETS['hi-IN'].health.transcript : PRESETS['en-IN'].health.transcript}"
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Transcription & Diagnostic Response */}
        <div className="flex flex-col gap-6">
          
          {/* Transcription Feed */}
          <div className="p-5 rounded-2xl border border-brand-border bg-brand-panel space-y-2.5 glass-panel min-h-[90px]">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono">User Transcript</span>
            <p className="text-xs text-slate-300 font-mono italic">
              {transcribingText || "No voice activity detected yet..."}
            </p>
          </div>

          {/* AI Response Display */}
          <div className="p-6 rounded-2xl border border-brand-border bg-brand-panel space-y-4 glass-panel flex-1">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono">AI Response</span>
              <div className="flex items-center gap-1 text-[10px] text-brand-teal font-mono">
                <Sparkles className="w-3.5 h-3.5 text-brand-teal" /> GEMINI FLASH
              </div>
            </div>

            {processing ? (
              <div className="space-y-2.5 animate-pulse py-2">
                <div className="h-3 bg-slate-900 rounded w-1/3"></div>
                <div className="h-3 bg-slate-900 rounded w-full"></div>
                <div className="h-3 bg-slate-900 rounded w-5/6"></div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-slate-200 leading-relaxed font-semibold">
                  {aiResponseText}
                </p>
                
                {aiResponseText !== activeLang.greeting && (
                  <button 
                    onClick={() => speakAloud(aiResponseText)}
                    className="p-1.5 rounded bg-brand-teal/10 border border-brand-teal/20 text-brand-teal text-[10px] font-mono flex items-center gap-1.5 hover:bg-brand-teal/20 transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Replay Speech
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Dynamically Resolved Recommendation Grid */}
          {renderRecommendationCard()}

        </div>

      </div>
    </div>
  );
}
