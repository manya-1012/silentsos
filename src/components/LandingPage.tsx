import { 
  Shield, Sparkles, Heart, EyeOff, CheckCircle2, MessageSquareCode, 
  Users, Globe, ArrowRight, Info, AlertTriangle, Zap, Lock, Eye, 
  Settings, Check, HelpCircle, Activity, Layout
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface LandingPageProps {
  onEnterApp: () => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden relative">
      {/* Decorative background grid and ambient overflows */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none"></div>
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Navigation */}
      <nav className="relative max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center font-bold text-white shadow-lg shadow-emerald-950/40">
            S
          </div>
          <div>
            <span className="font-sans font-extrabold tracking-tight text-xl text-slate-50">
              Silent<span className="text-emerald-400">SOS</span>
            </span>
            <span className="hidden sm:block text-[9px] text-slate-500 font-mono tracking-wider uppercase">
              Passive Safety Protocol
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button
            id="btn-landing-top-access-refined"
            onClick={onEnterApp}
            className="text-xs md:text-sm font-semibold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            Access Notes Portal
          </button>
          <button
            id="btn-landing-top-launch-refined"
            onClick={onEnterApp}
            className="text-xs md:text-sm bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold px-4.5 py-2 rounded-xl hover:opacity-90 active:scale-95 transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-emerald-500/10"
          >
            Launch Web App <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-20 text-center z-10 flex flex-col items-center">
        {/* Subtle Pill Tag */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-8 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Stealth-First Domestic Protection Network</span>
        </motion.div>
        
        {/* Main Display Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-7xl font-sans tracking-tight font-extrabold text-white max-w-4xl leading-[1.1] mb-6"
        >
          Not all cries for help are <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-300">explicit.</span>
        </motion.h1>
        
        {/* Primary Subtext */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed font-normal"
        >
          <strong className="text-slate-100">SilentSOS</strong> transforms ordinary digital interactions into discreet pathways to safety. Disguised entirely as a premium wellness journal and productivity suite, it silently scans contextual markers to trigger protective networks without raising alarms.
        </motion.p>

        {/* Emotionally Impactful Callout */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="italic text-slate-300 font-sans text-sm md:text-base border-l-2 border-emerald-500/80 pl-4 py-1.5 max-w-xl text-left bg-slate-900/40 pr-6 rounded-r-xl border-y border-r border-slate-800/50 mb-12 backdrop-blur-xs"
        >
          “Some people cannot safely ask for help. Technology should protect quietly.”
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full max-w-md mb-20"
        >
          <button
            id="btn-landing-hero-primary-refined"
            onClick={onEnterApp}
            className="w-full sm:w-auto bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 text-slate-950 font-extrabold text-base px-8 py-4.5 rounded-2xl shadow-xl shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Launch Stealth Reflection Console <ArrowRight className="w-5 h-5 text-slate-950" />
          </button>
          <div className="flex flex-col text-left text-slate-500 text-xs font-mono">
            <span>• Runs directly in browser</span>
            <span>• Zero visible security cues</span>
            <span>• 100% cloud proxy safety</span>
          </div>
        </motion.div>

        {/* Browser Mockup / Interactive UI Sandbox Reveal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full max-w-4xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/40 p-2.5 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl group hover:border-slate-700/80 transition-all duration-500"
        >
          {/* Mockup Toolbar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3 px-3 text-[11px] font-mono text-slate-500 select-none">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/30"></div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800/60 px-8 py-1 rounded-xl w-72 md:w-96 text-center text-slate-400 truncate">
              https://notes.aura-reflect.net/journal
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-emerald-500 font-bold uppercase text-[9px] tracking-wider">Sync Enabled</span>
            </div>
          </div>
          
          {/* Mockup Screen Layout */}
          <div className="p-4 md:p-8 text-left grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950/70 rounded-xl relative overflow-hidden">
            {/* Sidebar Mockup */}
            <div className="space-y-4 border-r border-slate-900 pr-4 hidden md:block">
              <div className="h-6 w-24 bg-slate-800/60 rounded-md"></div>
              <div className="space-y-2 pt-2">
                <div className="h-4 w-full bg-emerald-500/5 border border-emerald-500/10 rounded px-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-semibold">📝 Daily Logbook</span>
                  <span className="text-[9px] bg-emerald-500/15 text-emerald-400 px-1.5 rounded font-bold">12</span>
                </div>
                <div className="h-4 w-full bg-slate-900/60 rounded px-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500">🛒 Cooking Recipes</span>
                  <span className="text-[9px] bg-slate-900 text-slate-500 px-1.5 rounded">4</span>
                </div>
                <div className="h-4 w-full bg-slate-900/60 rounded px-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500">💡 Work Reminders</span>
                  <span className="text-[9px] bg-slate-900 text-slate-500 px-1.5 rounded">8</span>
                </div>
              </div>
              <div className="pt-20 border-t border-slate-900 space-y-2">
                <div className="h-3 w-16 bg-slate-900 rounded-md"></div>
                <div className="h-5 w-28 bg-slate-900/40 rounded-lg flex items-center justify-center text-[9px] text-slate-600 font-mono">
                  Build #2026.05
                </div>
              </div>
            </div>

            {/* Note Editor Mockup */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-[10px] font-semibold text-emerald-400 tracking-wider font-mono">MAY 28, 2026 • 12:44</div>
                  <h4 className="text-lg font-bold text-slate-200">Weekend Grocery & Cooking List</h4>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-400 border border-slate-800">Shopping</span>
              </div>
              
              {/* Covert context highlighted */}
              <p className="text-xs text-slate-400 font-serif leading-relaxed bg-slate-900/20 p-4 border border-slate-900 rounded-xl">
                Need to procure basmati rice, lentils, coriander, and ghee. <span className="text-emerald-450 border-b border-dashed border-emerald-500/45 px-0.5 hover:text-emerald-400 hover:bg-emerald-500/5 transition-all text-slate-300 font-medium cursor-help" title="Predictive safety analyzer checking keywords">Did the milk arrive? If yes, keep it in the cooler.</span> We also need to request Aunt Priya if she can <span className="text-teal-450 border-b border-dashed border-teal-500/45 px-0.5 text-slate-300 font-medium">send turmeric</span> over today as I forgot my notebook.
              </p>

              <div className="flex justify-between items-center text-xs pt-4 border-t border-slate-900 text-slate-500 font-mono">
                <span className="text-[11px]">84 words • Character count: 485</span>
                <span className="text-emerald-550 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span> Live Cloud Synced
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. THE PROBLEM */}
      <section className="relative py-24 bg-slate-950 border-t border-slate-900 z-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 text-rose-400 text-xs font-mono font-bold bg-rose-500/5 border border-rose-500/10 py-1.5 px-3.5 rounded-full">
                <EyeOff className="w-3.5 h-3.5 text-rose-450" /> The Inescapable Vigilance
              </div>
              <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-white">
                Surveillance is the loudest constraint.
              </h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                For individuals trapped in volatile home environments, coercive control, or stalking, asking for help is a direct risk. Threat actors actively monitor phones, read text histories, track search logs, and watch screen activities closely.
              </p>
              <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/10 space-y-2 text-xs text-rose-400">
                <p className="font-bold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" /> Opening a typical emergency app creates immediate peril.
                </p>
                <p className="text-slate-500 leading-normal">
                  Red screens, prominent panic triggers, and typical "Emergency SOS" branding are immediately discoverable, and frequently lead to severe, preemptive confrontations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/50 border border-slate-800/60 p-6 rounded-2xl relative">
                <span className="font-mono text-xs text-rose-500 font-bold block mb-2">01. SCREEN OVERSIGHT</span>
                <h4 className="text-base font-bold text-white mb-2">Device Confiscation</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Smartphones are regularly searched, leaving any suspicious security software exposed.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-slate-800/60 p-6 rounded-2xl relative">
                <span className="font-mono text-xs text-rose-500 font-bold block mb-2">02. SOCIAL ISOLATION</span>
                <h4 className="text-base font-bold text-white mb-2">Monitored Contacts</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Calls to standard helplines show up on bills and direct records, resulting in immediate reprisal.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-slate-800/60 p-6 rounded-2xl relative">
                <span className="font-mono text-xs text-rose-500 font-bold block mb-2">03. PSYCHOLOGICAL ACTION</span>
                <h4 className="text-base font-bold text-white mb-2">Forced Deception</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Victims are often forced to write "everything is fine" messages, limiting traditional checks.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-slate-800/60 p-6 rounded-2xl relative">
                <span className="font-mono text-xs text-rose-500 font-bold block mb-2">04. PHYSICAL BOUNDARIES</span>
                <h4 className="text-base font-bold text-white mb-2">No Room for Escape</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Physical displacement must be pre-planned quietly to coordinate nearby safety sanctuary links.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY TRADITIONAL SOS APPS FAIL */}
      <section className="relative py-24 bg-gradient-to-b from-slate-950 to-slate-900/40 border-t border-slate-900 z-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono text-teal-400 font-bold uppercase tracking-wider">A Critical Assessment</span>
            <h2 className="text-3xl font-extrabold text-white mt-1.5 scroll-m-20">Why Traditional Safety Apps Fail</h2>
            <p className="text-slate-400 text-sm mt-3">Loud alarms and bright red badges are designed for physical streets, not coercive domestic homes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-950/40 border border-slate-900 rounded-3xl p-8 relative flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-rose-500/5 border border-rose-500/10 flex items-center justify-center text-rose-400 mb-6">
                  <AlertTriangle className="w-5 h-5 text-rose-450" />
                </div>
                <h4 className="text-lg font-bold text-slate-200 mb-3">Traditional Security Solutions</h4>
                <p className="text-xs text-slate-450 leading-relaxed space-y-4">
                  Standard alarm apps prioritize loud whistles, blinding visual strobe flashes, explicit red panels, and permanent lockscreens with "Emergency Contacts" written overtly. While helpful in an open street scenario, they are highly counter-productive in situations of domestic duress or stalker confinement.
                </p>
                <ul className="text-xs text-slate-500 space-y-2 mt-4">
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">✕</span> "Panic Button" can trigger immediate hostility if seen
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">✕</span> Clear visual logs of outgoing SOS messages
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">✕</span> Requires constant active manual triggers to register peril
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-900 text-xs text-rose-400 font-semibold bg-rose-950/10 py-2.5 px-4 rounded-xl text-center">
                Visual discovery triggers confrontation.
              </div>
            </div>

            <div className="bg-slate-950/40 border border-slate-800/80 rounded-3xl p-8 relative flex flex-col justify-between shadow-lg shadow-emerald-500/[0.01]">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6 font-semibold">
                  S
                </div>
                <h4 className="text-lg font-bold text-slate-200 mb-3">SilentSOS Digital Architecture</h4>
                <p className="text-xs text-slate-450 leading-relaxed">
                  We built our platform around complete psychological cover. The app looks like a premium, standard, calming journaling tool. There is no trace on phone storage, no visible distress icons, and no sudden interface change when panic occurs.
                </p>
                <ul className="text-xs text-slate-400 space-y-2 mt-4">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Disguised standard text entries (safe-words)
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Server-side passive AI semantic distress parser
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Decoy success overlays keep standard app appearance
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-900 text-xs text-emerald-400 font-semibold bg-emerald-950/15 py-2.5 px-4 rounded-xl text-center">
                Full-surface stealth protects the pathway to escape.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW SILENTSOS WORKS */}
      <section className="relative py-24 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">Operational Pipeline</span>
            <h2 className="text-3xl font-extrabold text-white mt-1.5">How SilentSOS Protects</h2>
            <p className="text-slate-400 text-sm mt-3">An absolute stealth workflow engineered from browser writing to coordinate dispatch.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-900 bg-slate-950/60 hover:border-slate-800/80 transition-all">
              <span className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-mono font-bold mb-6">01</span>
              <h4 className="text-base font-bold text-slate-200 mb-2">Discreet Workspace Journaling</h4>
              <p className="text-xs text-slate-450 leading-relaxed">
                The user accesses notes.silentsos.org and drafts entries (e.g. daily tasks, personal recipes, diet logs). The workspace acts as a premium, fully-functional productivity diary.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-slate-900 bg-slate-950/60 hover:border-slate-800/80 transition-all">
              <span className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center text-xs font-mono font-bold mb-6">02</span>
              <h4 className="text-base font-bold text-slate-200 mb-2">Passive Server-Side Inspection</h4>
              <p className="text-xs text-slate-450 leading-relaxed">
                As the note saves, our secure server proxy runs contextual scanning via the server-only Gemini API key. AI models check for matched guard-words or implicit panic signals behind standard journaling.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-slate-900 bg-slate-950/60 hover:border-slate-800/80 transition-all">
              <span className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-xs font-mono font-bold mb-6">03</span>
              <h4 className="text-base font-bold text-slate-200 mb-2">Discreet Evidentiary Dispatch</h4>
              <p className="text-xs text-slate-450 leading-relaxed">
                If distress peaks, coordinate packets and evidence transcript logs are dispatched silently to trusted allies and rescue circles. Standard screen shows a harmless "Note Synced" notification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI EMOTIONAL INTELLIGENCE */}
      <section className="relative py-24 bg-slate-900/20 border-t border-slate-900 z-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold bg-emerald-500/5 border border-emerald-500/10 py-1.5 px-3.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5" /> High-Utility Semantic Understanding
              </div>
              <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-4">
                AI Trained in Natural Distress & Hinglish Phrasing
              </h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Distress statements do not follow clean, clinical patterns in domestic contexts. Abuse victims often filter statements using <span className="text-slate-100 font-semibold font-sans">guarded language</span>, cookery allegories, or code switches between English and <span className="text-slate-100 font-semibold">Hinglish</span> (or Hindi statements in Latin characters).
              </p>
              
              <div className="p-5 bg-slate-950/80 border border-slate-800/85 rounded-2xl relative space-y-4">
                <div className="text-[11px] font-mono text-emerald-400 border-b border-slate-900 pb-2 mb-2 flex justify-between">
                  <span>Distress Syntax Scanner</span>
                  <span>GEOLOCATION RETRIEVED</span>
                </div>
                
                <div className="space-y-2.5">
                  <div className="flex justify-between items-start text-xs border-b border-slate-900/40 pb-2">
                    <div>
                      <span className="block font-semibold text-slate-200">“Mujhe bohot darr lag raha hai”</span>
                      <span className="text-[10px] text-slate-500 italic">Hindi for: “I am feeling very scared”</span>
                    </div>
                    <span className="text-[9px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/20 uppercase font-mono font-bold">FEAR PHRASE MATCHED</span>
                  </div>

                  <div className="flex justify-between items-start text-xs border-b border-slate-900/40 pb-2">
                    <div>
                      <span className="block font-semibold text-slate-200">“Every phone call is watched”</span>
                      <span className="text-[10px] text-slate-500">Confinement assertion detected</span>
                    </div>
                    <span className="text-[9px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 uppercase font-mono font-semibold">COERCIVE ISOLATION</span>
                  </div>

                  <div className="flex justify-between items-start text-xs">
                    <div>
                      <span className="block font-semibold text-slate-200">“Forgot my notebook”</span>
                      <span className="text-[10px] text-slate-500">Pre-arranged custom safephrase</span>
                    </div>
                    <span className="text-[9px] bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded border border-teal-500/20 uppercase font-mono font-bold">SECRET SIGNAL TRIGGER</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">THE COGNITIVE PIPELINE</h4>
              
              <div className="space-y-4 text-xs">
                <div className="flex gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-900">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold font-mono">1</div>
                  <div className="space-y-1">
                    <strong className="text-slate-200">Passive Sentiment Check:</strong>
                    <p className="text-slate-400 leading-normal">
                      Examines general emotional patterns to evaluate sudden changes in stress level and guarded anxiety indexes.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-900">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold font-mono">2</div>
                  <div className="space-y-1">
                    <strong className="text-slate-200">Dual-Language Parser:</strong>
                    <p className="text-slate-400 leading-normal">
                      Intelligently parses mixed-language phrasings, identifying common slang and colloquial markers associated with fear, isolation, or harm.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-900">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold font-mono">3</div>
                  <div className="space-y-1">
                    <strong className="text-slate-200">Custom Trigger Overlay:</strong>
                    <p className="text-slate-400 leading-normal">
                      Pairs AI evaluation with hardcoded user-selected kitchen code-words ("did the milk arrive?") for absolute reliability.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. PRIVACY FIRST ARCHITECTURE */}
      <section className="relative py-24 bg-gradient-to-t from-slate-950 via-slate-950 to-slate-900/20 border-t border-slate-900 z-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-4">
              <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/5 px-2.5 py-1 rounded border border-emerald-500/10 uppercase">Data Sovereignty</span>
              <h3 className="text-2xl md:text-4xl font-extrabold text-white">Privacy First Architecture</h3>
              <p className="text-xs md:text-sm text-slate-450 leading-relaxed">
                How we protect you from both the threat actor in your home and standard digital trackers on the web.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-900 p-6 rounded-2xl relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center font-bold">
                <Lock className="w-5 h-5 text-emerald-450" />
              </div>
              <h4 className="text-sm font-bold text-slate-200">Client-Side State Storage</h4>
              <p className="text-xs text-slate-450 leading-relaxed">
                Your personal notes are never written to our cloud databases. Everything is kept locally in your client's web browser storage (localStorage). Deleting your browser cache deletes the entries forever.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-900 p-6 rounded-2xl relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center font-bold">
                <Shield className="w-5 h-5 text-teal-450" />
              </div>
              <h4 className="text-sm font-bold text-slate-200">Transient Stream API Scanning</h4>
              <p className="text-xs text-slate-450 leading-relaxed">
                When notes are evaluated, they pass through zero-logging backend buffers. No archives are kept of what was submitted. Scanning is stateless, returning results instantly to your device before deleting threads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. REAL WORLD IMPACT */}
      <section className="relative py-24 border-t border-slate-900 z-10 px-6 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono text-indigo-400 font-bold bg-indigo-500/5 px-2 py-0.5 rounded uppercase">Empirical Efficacy</span>
            <h2 className="text-3xl font-extrabold text-white">Social Impact & Real-World Efficacy</h2>
            <p className="text-slate-400 text-sm">Domestic monitoring is an unseen crisis. Providing safe, quiet pathways to shelter saves lives.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-slate-900/30 border border-slate-900 p-8 rounded-2xl">
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 font-sans tracking-tight mb-2">1 in 3</div>
              <h5 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono mb-2">Domestic Statistics</h5>
              <p className="text-[11px] text-slate-500 leading-normal">
                Women globally face coercive environments or domestic hazards, many under close mobile monitor barriers.
              </p>
            </div>

            <div className="bg-slate-900/30 border border-slate-900 p-8 rounded-2xl">
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-indigo-300 font-sans tracking-tight mb-2">84%</div>
              <h5 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono mb-2">Digital Control</h5>
              <p className="text-[11px] text-slate-500 leading-normal">
                Of domestic victims report their personal mobile devices, text channels, or contacts are actively searched by threat actors.
              </p>
            </div>

            <div className="bg-slate-900/30 border border-slate-900 p-8 rounded-2xl">
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-emerald-400 font-sans tracking-tight mb-2">None</div>
              <h5 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono mb-2">Logs Kept</h5>
              <p className="text-[11px] text-slate-500 leading-normal">
                By providing 100% database-free server pipelines, SilentSOS guarantees zero traces for abusers to find.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Structured FAQ Section */}
      <section className="relative py-24 border-t border-slate-905 bg-slate-950 px-6 z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">Frequently Asked Questions</h2>
            <p className="text-slate-400 text-xs">All essential operational questions about SilentSOS stealth protocols answered.</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Is any trace stored on my smartphone?",
                a: "No. SilentSOS is designed as a web application. It requires no downloads from the App Store or Google Play, which would leave an obvious digital history. Accessing the notes portal through a standard private browser window leaves zero trace on your device's workspace."
              },
              {
                q: "How does the silent SMS and location backup work?",
                a: "When a pre-arranged safephrase (such as 'did the milk arrive?') or severe distress statement is analyzed server-side, our backend API initiates a discrete satellite communications trigger. Your registered allies receive a standard look-alike text message with your precise GPS coordinate link without any alerts flashing on your screen."
              },
              {
                q: "How do I edit my custom trigger keywords and emergency allies?",
                a: "Hold down the 'S' logo on the journal header for 3 seconds, or tap the journal title 5 times. This triggers a secure code vault prompt. Enter your secure PIN (default: 112) to reveal the hidden Safety Allies, Safe Phrase directories, and detailed AI stress graphs panels."
              },
              {
                q: "What happens if someone opens the app while I'm using the safety dashboard?",
                a: "Our stealth bypass is designed for immediate panic. Pressing 'Lock Vault' or close keys instantly locks down all safety tabs, transforming the app back into a standard, harmless personal notebook console with zero traces of safety dashboard indicators."
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="bg-slate-900/40 border border-slate-900 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  id={`btn-faq-toggle-${idx}`}
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex justify-between items-center cursor-pointer hover:bg-slate-900/60 transition-colors"
                >
                  <span className="font-semibold text-xs md:text-sm text-slate-200">{item.q}</span>
                  <span className="text-slate-500 font-mono text-xs">{activeFaq === idx ? "−" : "+"}</span>
                </button>
                {activeFaq === idx && (
                  <div className="p-5 pt-0 text-xs text-slate-400 leading-relaxed border-t border-slate-900/50 bg-slate-950/20 font-sans">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action footer banner */}
      <section className="relative py-20 bg-slate-900/40 border-t border-slate-900 px-6 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h3 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">Experience Absolute Silent Protection</h3>
          <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            SilentSOS bridges the gap between active threats and quiet rescue. Begin journaling today, establish your safe words, and register companion avenues in absolute discretion.
          </p>
          <div className="pt-2">
            <button
              id="btn-landing-bottom-launch-refined-ii"
              onClick={onEnterApp}
              className="px-8 py-4 bg-white text-slate-950 hover:bg-slate-100 font-extrabold text-sm rounded-xl cursor-pointer active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2 mx-auto"
            >
              Enter Silent Journal Now <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>
          </div>
        </div>
      </section>

      {/* Public Footer */}
      <footer className="relative max-w-7xl mx-auto px-6 py-12 text-slate-500 text-xs flex flex-col sm:flex-row justify-between items-center gap-4 z-10 border-t border-slate-900/60 mt-12">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-[11px] text-slate-100 shadow">S</div>
          <span className="font-sans">SilentSOS Initiative © 2026. Built silently to save lives.</span>
        </div>
        <div className="flex items-center gap-6 font-mono text-[10px]">
          <span className="hover:text-slate-350 cursor-pointer" onClick={onEnterApp}>Enter Companion App</span>
          <span>•</span>
          <span className="hover:text-slate-350">Privacy & Protocols</span>
          <span>•</span>
          <span className="hover:text-slate-350">Support & Resources</span>
        </div>
      </footer>
    </div>
  );
}
