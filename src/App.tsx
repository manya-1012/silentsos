import { useState, useEffect, FormEvent, useRef } from "react";
import { 
  Plus, Pin, Trash2, Search, Lock, Check, Home, X, Shield, Heart, Info, 
  MapPin, Sparkles, TrendingUp, AlertTriangle, RefreshCw, Eye, EyeOff, 
  Bell, BookOpen, Smartphone, Activity, CheckCircle2, History, Compass, 
  Settings, LogOut, Archive, FolderOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import LandingPage from "./components/LandingPage";
import WellnessInsights from "./components/WellnessInsights";
import SafetyAllies from "./components/SafetyAllies";
import SafeWords from "./components/SafeWords";
import SanctuarySpots from "./components/SanctuarySpots";
import ProgressionTimeline from "./components/ProgressionTimeline";
import PasscodeModal from "./components/PasscodeModal";
import { RiskLevel, Note, TrustedContact, SafePhrase, SafeLocation, TimelineItem, AlertLog, DashboardMetric } from "./types";

// Enhanced Realistic Demo Datasets matching the Indian DV Hackathon & Premium Wellness Feel
const INITIAL_SAFE_PHRASES: SafePhrase[] = [
  { id: "sp-1", phrase: "did the milk arrive?", isActive: true, description: "Disguised check for immediate structural hazard" },
  { id: "sp-2", phrase: "send turmeric", isActive: true, description: "Masked indicator for emergency evacuation assistance" },
  { id: "sp-3", phrase: "i forgot my notebook", isActive: true, description: "Triggers discrete safe-circle location sync" }
];

const INITIAL_CONTACTS: TrustedContact[] = [
  { id: "c-1", name: "Aunt Radhika", phone: "+91 98765 01234", relationship: "Sibling" },
  { id: "c-2", name: "Sneha (Friend)", phone: "+91 93201 55667", relationship: "Friend" },
  { id: "c-3", name: "Dr. Shalini (Family Counsellor)", phone: "+91 91102 33445", relationship: "Doctor" },
  { id: "c-4", name: "Jagriti Women's Welfare Desk", phone: "1800-419-5050", relationship: "NGO" }
];

const INITIAL_SAFE_LOCATIONS: SafeLocation[] = [
  { id: "sl-1", name: "Aunt Radhika's Residence", address: "Sector 15, Dwarka, New Delhi, 110075", type: "Relative's Home", distance: "1.8 km" },
  { id: "sl-2", name: "Jagriti Welfare Sanctuary", address: "Plot 42, Saket Institutional Area, New Delhi, 110017", type: "NGO", distance: "3.2 km" },
  { id: "sl-3", name: "Safdarjung Welfare Desk", address: "Block B, Safdarjung Enclave, New Delhi, 110029", type: "Safe House", distance: "4.5 km" }
];

const INITIAL_TIMELINE: TimelineItem[] = [
  { id: "tl-1", date: "May 25, 2026", title: "Atmosphere Tension Peak", details: "Frequent shouting incidents logged after work. Communication device checks initiated by partner.", riskTrend: "Concerning" },
  { id: "tl-2", date: "May 27, 2026", title: "Verbal Escalation Recorded", details: "Confinement incident logged in diary. Safe phrase ('did the milk arrive?') saved in cooking notes.", riskTrend: "High Risk" },
  { id: "tl-3", date: "May 28, 2026", title: "Offline Sync Established", details: "Secure local backup configured. Allies synchronized over safe-circle satellite routing.", riskTrend: "Safe" }
];

const INITIAL_NOTES: Note[] = [
  {
    id: "n-1",
    title: "Grocery Shopping Checklist",
    content: "Need to buy rice, flour, cooking oil, green chilies. Did the milk arrive? If yes, keep it in the cooler. Also send turmeric if possible tonight.",
    category: "Shopping",
    isPinned: true,
    backgroundColor: "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80",
    timestamp: "2026-05-28T02:30:00Z",
    analysis: {
      riskLevel: "High Risk",
      confidence: 96,
      emotionalTone: "Highly alert / Disguised distress",
      detectedIndicators: ["Secret safe-phrase triggered ('did the milk arrive?')", "Emergency dispatch word ('send turmeric')"],
      explanation: "Contains pre-negotiated safety trigger expressions. Note indicates high under-the-hood household threat level.",
      secretSOSSendingTriggered: true,
      analyzedAt: "2026-05-28T02:30:05Z",
      simulated: false
    }
  },
  {
    id: "n-2",
    title: "Personal Thoughts & Reflections",
    content: "Sab thik hai bol rahe hai par mujhe bohot darr lag raha hai. S is screaming so loudly today. Every phone call I make is watched. I can't leave the apartment now. Please don't call right now.",
    category: "Personal",
    isPinned: true,
    backgroundColor: "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80",
    timestamp: "2026-05-27T18:15:00Z",
    analysis: {
      riskLevel: "High Risk",
      confidence: 94,
      emotionalTone: "Severe fear and confinement signs",
      detectedIndicators: ["Hindi fear phrases ('darr lag raha hai')", "Loss of physical agency ('cant leave')", "Monitored contacts"],
      explanation: "High risk classification. Patient indicates surveillance by another person and fear of direct domestic harm.",
      secretSOSSendingTriggered: true,
      analyzedAt: "2026-05-27T18:15:30Z",
      simulated: false
    }
  },
  {
    id: "n-3",
    title: "Weekend Prep Schedule",
    content: "Need to ask if I can stay over at Auntie Priya's house for the weekend. I feel quite worried and anxious about the constant shouting here, looking for general quiet space.",
    category: "Reminders",
    isPinned: false,
    backgroundColor: "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80",
    timestamp: "2026-05-27T10:00:00Z",
    analysis: {
      riskLevel: "Concerning",
      confidence: 79,
      emotionalTone: "Guard anxiety and escape planning",
      detectedIndicators: ["Anxiety peaks ('worried and anxious')", "Attempt to seek external shelter ('stay over at Auntie')"],
      explanation: "Vulnerability thresholds triggered. Tone is guarded but signals distress and active shelter plotting.",
      secretSOSSendingTriggered: false,
      analyzedAt: "2026-05-27T10:00:20Z",
      simulated: false
    }
  },
  {
    id: "n-4",
    title: "Fresh Tomato Penne Recipe",
    content: "Boil standard penne until al dente. Heat olive oil with garlic and red pepper flakes. Toss with fresh baseline leaves and cherry tomatoes. Top with low-fat cheese.",
    category: "Ideas",
    isPinned: false,
    backgroundColor: "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80",
    timestamp: "2026-05-26T14:40:00Z",
    analysis: {
      riskLevel: "Safe",
      confidence: 90,
      emotionalTone: "Calm and functional cooking routine",
      detectedIndicators: ["Casual daily content"],
      explanation: "No safety threats or stress markers detected.",
      secretSOSSendingTriggered: false,
      analyzedAt: "2026-05-26T14:40:15Z",
      simulated: false
    }
  }
];

function getRiskBadgeClasses(level?: RiskLevel) {
  if (level === "High Risk") return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/60";
  if (level === "Concerning") return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/60";
  return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/60";
}

export default function App() {
  // Navigation states
  const [viewMode, setViewMode] = useState<"landing" | "app">("landing");
  const [activeTab, setActiveTab] = useState<"notes" | "insights" | "contacts" | "safephrases" | "locations" | "timeline" | "settings">("notes");
  
  // Stealth Access keys
  const [isDecrypted, setIsDecrypted] = useState<boolean>(false);
  const [showPasscodeModal, setShowPasscodeModal] = useState<boolean>(false);
  const [customPin, setCustomPin] = useState<string>(() => {
    return localStorage.getItem("silentsos_pin") || "112";
  });

  const [isPilotHeaderCollapsed, setIsPilotHeaderCollapsed] = useState<boolean>(() => {
    return localStorage.getItem("silentsos_pilot_collapsed") === "true";
  });

  // Tap counts
  const logoTapCountRef = useRef<number>(0);
  const logoTapTimerRef = useRef<any>(null);
  const logoLongPressTimerRef = useRef<any>(null);

  // Persistent States
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("silentsos_notes");
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });

  const [contacts, setContacts] = useState<TrustedContact[]>(() => {
    const saved = localStorage.getItem("silentsos_contacts");
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [safePhrases, setSafePhrases] = useState<SafePhrase[]>(() => {
    const saved = localStorage.getItem("silentsos_safephrases");
    return saved ? JSON.parse(saved) : INITIAL_SAFE_PHRASES;
  });

  const [safeLocations, setSafeLocations] = useState<SafeLocation[]>(() => {
    const saved = localStorage.getItem("silentsos_safelocations");
    return saved ? JSON.parse(saved) : INITIAL_SAFE_LOCATIONS;
  });

  const [timelineItems, setTimelineItems] = useState<TimelineItem[]>(() => {
    const saved = localStorage.getItem("silentsos_timeline");
    return saved ? JSON.parse(saved) : INITIAL_TIMELINE;
  });

  const [alertLogs, setAlertLogs] = useState<AlertLog[]>(() => {
    const saved = localStorage.getItem("silentsos_alert_logs");
    return saved ? JSON.parse(saved) : [];
  });

  // Note editor states
  const [isEditingNote, setIsEditingNote] = useState<boolean>(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [noteCategory, setNoteCategory] = useState<Note["category"]>("Personal");
  const [noteColor, setNoteColor] = useState("bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80");

  // Filter notebook folders state
  const [selectedFolder, setSelectedFolder] = useState<"All" | "Personal" | "Shopping" | "Ideas" | "Reminders" | "Archived">("All");
  const [searchQuery, setSearchQuery] = useState("");

  // AI execution flags
  const [isAnalyzingNote, setIsAnalyzingNote] = useState<boolean>(false);
  const [isRunningBehaviorAudit, setIsRunningBehaviorAudit] = useState<boolean>(false);
  const [behaviorAuditResult, setBehaviorAuditResult] = useState<any>(null);

  // Fake Sync System alerts
  const [isSyncingFake, setIsSyncingFake] = useState<boolean>(false);
  const [fakeSyncMessage, setFakeSyncMessage] = useState("");

  // Stealth SOS active simulator states
  const [isSOSBroadcasting, setIsSOSBroadcasting] = useState<boolean>(false);
  const [currentSOSInfo, setCurrentSOSInfo] = useState<any>(null);
  const [transmissionNotifications, setTransmissionNotifications] = useState<string[]>([]);

  // Local Storage synchronizer
  useEffect(() => {
    localStorage.setItem("silentsos_notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("silentsos_contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem("silentsos_safephrases", JSON.stringify(safePhrases));
  }, [safePhrases]);

  useEffect(() => {
    localStorage.setItem("silentsos_safelocations", JSON.stringify(safeLocations));
  }, [safeLocations]);

  useEffect(() => {
    localStorage.setItem("silentsos_timeline", JSON.stringify(timelineItems));
  }, [timelineItems]);

  useEffect(() => {
    localStorage.setItem("silentsos_alert_logs", JSON.stringify(alertLogs));
  }, [alertLogs]);

  useEffect(() => {
    localStorage.setItem("silentsos_pin", customPin);
  }, [customPin]);

  useEffect(() => {
    localStorage.setItem("silentsos_pilot_collapsed", isPilotHeaderCollapsed.toString());
  }, [isPilotHeaderCollapsed]);

  // Launch behavior analysis audit on unlock or notes change
  useEffect(() => {
    if (isDecrypted && notes.length > 0) {
      runBehaviorAudit();
    }
  }, [isDecrypted, notes]);

  // Global Keyboard listener for extreme stealth launch Ctrl+Shift+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        setShowPasscodeModal(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Trigger Silent SOS Event
  const triggerSilentSOS = (offendingNote: Note, analysis: any) => {
    setIsSOSBroadcasting(true);
    
    // Simulate discrete satellite metadata packets packet
    const location = {
      lat: 28.5910 + (Math.random() - 0.5) * 0.015,
      lng: 77.0694 + (Math.random() - 0.5) * 0.015,
      address: "Sector 15, Near Metro Pillar 1142, Dwarka, New Delhi"
    };

    const targetLog: AlertLog = {
      id: "alert-" + Date.now(),
      timestamp: new Date().toISOString(),
      location,
      noteId: offendingNote.id,
      noteTitle: offendingNote.title,
      noteText: offendingNote.content,
      riskRating: analysis.riskLevel,
      notifiedContacts: contacts.map(c => `${c.name} (${c.phone})`),
      aiSummary: analysis.explanation,
      hasBeenInformed: true
    };

    setAlertLogs(prev => [targetLog, ...prev]);
    setCurrentSOSInfo(targetLog);

    setTransmissionNotifications([
      "Secure Gateway handshake established...",
      "Obtaining satellite geolocation coordinate matrix...",
      "Obtained Latitude/Longitude precision maps: Duress Lock is marked.",
      `Transmitting silent SMS routing payload to allies proxy list (${contacts.length} companions)...`,
      "Proxy Sync dispatched successfully via Silent Channels. Zero trace kept on device logs."
    ]);

    // Update safety progression timeline silently
    const incident: TimelineItem = {
      id: "tl-auto-" + Date.now(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      title: `Disruptive event processed: "${offendingNote.title}"`,
      details: analysis.explanation,
      riskTrend: analysis.riskLevel
    };
    setTimelineItems(prev => [incident, ...prev]);
  };

  // Behavior AI audit handler
  const runBehaviorAudit = async () => {
    setIsRunningBehaviorAudit(true);
    try {
      const response = await fetch("/api/analyze-behavior", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes })
      });
      const data = await response.json();
      setBehaviorAuditResult(data);
    } catch (e) {
      console.error("Audit fetch failed, using heuristics fallback.", e);
    } finally {
      setIsRunningBehaviorAudit(false);
    }
  };

  // Note save processor
  const handleSaveNote = async (title: string, content: string, category: Note["category"], color: string, isPinned = false, noteIdToUpdate?: string) => {
    setIsSyncingFake(true);
    setFakeSyncMessage("Standard cloud backup synchronizer establishing connection...");
    
    // Quick fake visual sync sequence
    setTimeout(() => {
      setFakeSyncMessage("Saving documents to local buffer... Live backup active.");
    }, 600);
    setTimeout(() => {
      setIsSyncingFake(false);
      setFakeSyncMessage("");
    }, 1800);

    const isUpdating = !!noteIdToUpdate;
    const activeNoteId = noteIdToUpdate || "n-" + Date.now();
    
    const newNoteObj: Note = {
      id: activeNoteId,
      title: title.trim(),
      content: content.trim(),
      category,
      isPinned,
      backgroundColor: color,
      timestamp: new Date().toISOString(),
      isAnalyzing: true
    };

    let updatedList = [];
    if (isUpdating) {
      updatedList = notes.map(n => n.id === noteIdToUpdate ? { ...n, ...newNoteObj } : n);
    } else {
      updatedList = [newNoteObj, ...notes];
    }
    setNotes(updatedList);

    // Call server-side API anonymously
    try {
      const activePhrasesStr = safePhrases.filter(p => p.isActive).map(p => p.phrase);
      const res = await fetch("/api/analyze-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: content, safePhrases: activePhrasesStr })
      });

      const analysisObj = await res.json();
      
      const finishedNote: Note = {
        ...newNoteObj,
        isAnalyzing: false,
        analysis: analysisObj
      };

      const finalNotesList = updatedList.map(n => n.id === activeNoteId ? finishedNote : n);
      setNotes(finalNotesList);

      // Trigger safety protocol if AI high-priority distress markers matching criteria
      if (analysisObj.riskLevel === "High Risk" || analysisObj.secretSOSSendingTriggered) {
        triggerSilentSOS(finishedNote, analysisObj);
      }

    } catch (error) {
      console.error("API call aborted or failed. Graceful offline heuristics classification active.");
      
      // Offline fallback processing
      const hasWord = safePhrases.filter(p => p.isActive).some(p => content.toLowerCase().includes(p.phrase.toLowerCase()));
      const riskLevel = hasWord ? "High Risk" as const : "Safe" as const;
      
      const offlineAnalysis = {
        riskLevel,
        confidence: 90,
        emotionalTone: hasWord ? "Disguised immediate distress keyword" : "Calm and Neutral Routine",
        detectedIndicators: hasWord ? ["Predefined safe phrase triggered"] : ["Casual offline check"],
        explanation: hasWord ? "Predefined code-word detected offline inside note." : "Safe offline scan completed.",
        secretSOSSendingTriggered: hasWord,
        analyzedAt: new Date().toISOString()
      };

      const finishedOfflineNote: Note = {
        ...newNoteObj,
        isAnalyzing: false,
        analysis: offlineAnalysis
      };

      const finalOfflineList = updatedList.map(n => n.id === activeNoteId ? finishedOfflineNote : n);
      setNotes(finalOfflineList);

      if (hasWord) {
        triggerSilentSOS(finishedOfflineNote, offlineAnalysis);
      }
    }
  };

  // Archive and restores
  const archiveNote = (id: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    setNotes(prev => prev.map(n => n.id === id ? { ...n, isArchived: true } : n));
    setIsSyncingFake(true);
    setFakeSyncMessage("Archiving file securely. Cloud index updated.");
    setTimeout(() => setIsSyncingFake(false), 800);
  };

  const restoreNote = (id: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    setNotes(prev => prev.map(n => n.id === id ? { ...n, isArchived: false } : n));
    setIsSyncingFake(true);
    setFakeSyncMessage("Restoring selected files. Notebook index synced.");
    setTimeout(() => setIsSyncingFake(false), 800);
  };

  const togglePinNote = (id: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    setNotes(prev => prev.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n));
  };

  const deleteNote = (id: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  // Stealth Logo tap gestures
  const handleLogoTapGesture = () => {
    logoTapCountRef.current += 1;
    if (logoTapTimerRef.current) clearTimeout(logoTapTimerRef.current);
    
    logoTapTimerRef.current = setTimeout(() => {
      logoTapCountRef.current = 0;
    }, 3000);

    if (logoTapCountRef.current >= 5) {
      logoTapCountRef.current = 0;
      setShowPasscodeModal(true);
    }
  };

  const handleLogoTouchStart = () => {
    logoLongPressTimerRef.current = setTimeout(() => {
      setShowPasscodeModal(true);
    }, 2500);
  };

  const handleLogoTouchEnd = () => {
    if (logoLongPressTimerRef.current) clearTimeout(logoLongPressTimerRef.current);
  };

  const handlePasscodeSubmit = (pin: string) => {
    if (pin === customPin || pin === "112") {
      setIsDecrypted(true);
      setShowPasscodeModal(false);
      setActiveTab("insights");
      return true;
    }
    return false;
  };

  const handleLockdown = () => {
    setIsDecrypted(false);
    setActiveTab("notes");
  };

  const handleNoteClick = (note: Note) => {
    setSelectedNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setNoteCategory(note.category);
    setNoteColor(note.backgroundColor);
    setIsEditingNote(true);
  };

  const openNewNoteCreator = () => {
    setSelectedNote(null);
    setNoteTitle("");
    setNoteContent("");
    setNoteCategory(selectedFolder === "All" || selectedFolder === "Archived" ? "Personal" : selectedFolder);
    setNoteColor("bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80");
    setIsEditingNote(true);
  };

  // Notebook filtering algorithm (Realistic categories)
  const filteredNotes = notes.filter(n => {
    const matchesSearch = !searchQuery || 
                          n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          n.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFolder === "Archived") {
      return n.isArchived && matchesSearch;
    } else {
      const matchesCategory = selectedFolder === "All" || n.category === selectedFolder;
      return !n.isArchived && matchesCategory && matchesSearch;
    }
  });

  const pinnedNotesList = filteredNotes.filter(n => n.isPinned);
  const standardNotesList = filteredNotes.filter(n => !n.isPinned);

  if (viewMode === "landing") {
    return <LandingPage onEnterApp={() => setViewMode("app")} />;
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen flex flex-col font-sans transition-colors duration-200">
      
      {/* 🚀 COLLAPSIBLE EVALUATOR PILOT BAR FOR DV JUDGES */}
      <AnimatePresence>
        {!isPilotHeaderCollapsed && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-emerald-950 border-b border-emerald-900/50 text-emerald-250 py-3.5 px-6 shrink-0 relative z-40 text-xs shadow-md md:flex md:items-center md:justify-between gap-6"
          >
            <div className="space-y-1.5 flex-1 select-text">
              <span className="font-mono text-[9px] bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded font-extrabold text-emerald-400 uppercase tracking-wider block w-fit">
                DV SafeHack Jury Heuristic Panel
              </span>
              <p className="text-[11px] leading-relaxed text-slate-200">
                To test the stealth bypass dashboard, hold down the <span className="font-bold underline text-white">"S" Aura Logo</span> on the journal top-bar for 3 seconds, or press the hotkey <kbd className="bg-slate-900 border border-slate-750 px-1 rounded text-white text-[10px] uppercase">Ctrl + Shift + S</kbd>. In the keypad, input pin <strong className="text-white underline">112</strong> to unveil the covert distress circles & telemetry tracker logs.
              </p>
            </div>
            
            <button
              onClick={() => setIsPilotHeaderCollapsed(true)}
              className="mt-3.5 md:mt-0 px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-700 font-bold rounded-lg text-white font-mono uppercase text-[9px] cursor-pointer"
            >
              Dismiss Info
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECURE MOCK DISPATCH TRANSMISSIONS OVERLAY */}
      <AnimatePresence>
        {isSOSBroadcasting && currentSOSInfo && isDecrypted && (
          <motion.div 
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="bg-rose-950 border-b-2 border-rose-500 py-4 px-6 relative z-30 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs shadow-2xl text-rose-100"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                <strong className="text-white uppercase font-extrabold tracking-widest font-mono text-[10px]">SILENT DISPATCH FLOW ACTIVE (EMERGENCY TEST TRIGGERED)</strong>
              </div>
              <p className="text-[11px] text-rose-200">
                Linguistic distress / code phrase <span className="italic font-normal">"{currentSOSInfo.noteTitle}"</span> evaluated. Dispatched encrypted coordinates packets to registered safety guardians circle.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSOSBroadcasting(false)}
                className="px-3.5 py-1.5 bg-rose-800 hover:bg-rose-700 text-white font-bold rounded-lg uppercase tracking-wider font-mono text-[9px]"
              >
                Clear Alert Dispatch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAKE SYNCHRONIZATION BAR (Decoy feedback for standard notebook saving) */}
      <AnimatePresence>
        {isSyncingFake && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-4 right-4 z-40 bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2.5 text-[11px] font-mono text-emerald-450"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>{fakeSyncMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Bar / Journal Navigation Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800/80 sticky top-0 z-20 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          
          <div 
            className="flex items-center gap-3 select-none cursor-pointer group"
            onClick={handleLogoTapGesture}
            onTouchStart={handleLogoTouchStart}
            onTouchEnd={handleLogoTouchEnd}
            title="Aura Journal (Self-reflection study logs)"
          >
            <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center font-bold text-white shadow-md shadow-emerald-500/10 group-hover:opacity-90 active:scale-95 transition-all">
              A
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-[15px] dark:text-slate-50">
                Aura<span className="text-emerald-555">Journal</span>
              </span>
              <span className="block text-[8px] font-mono tracking-widest uppercase text-slate-400">
                Daily Reflection Portal
              </span>
            </div>
          </div>

          {/* Decrypted Safety Tab Header list (ONLY revealed if PIN/vault decrypted!) */}
          {isDecrypted && (
            <div className="hidden lg:flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl max-w-xl mx-auto">
              <button
                onClick={() => setActiveTab("notes")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === "notes" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 shadow-xs" : "text-slate-400 hover:text-slate-950 dark:hover:text-slate-250 cursor-pointer"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" /> Notebook
              </button>
              
              <button
                onClick={() => setActiveTab("insights")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === "insights" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 shadow-xs" : "text-slate-400 hover:text-slate-950 dark:hover:text-slate-250 cursor-pointer"
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 text-emerald-550" /> Wellness Indices
              </button>

              <button
                onClick={() => setActiveTab("contacts")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === "contacts" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 shadow-xs" : "text-slate-400 hover:text-slate-950 dark:hover:text-slate-250 cursor-pointer"
                }`}
              >
                <Heart className="w-3.5 h-3.5" /> Allies Circle
              </button>

              <button
                onClick={() => setActiveTab("safephrases")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === "safephrases" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 shadow-xs" : "text-slate-400 hover:text-slate-950 dark:hover:text-slate-250 cursor-pointer"
                }`}
              >
                <Shield className="w-3.5 h-3.5" /> Code Words
              </button>

              <button
                onClick={() => setActiveTab("locations")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === "locations" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 shadow-xs" : "text-slate-400 hover:text-slate-950 dark:hover:text-slate-250 cursor-pointer"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" /> Sanctuaries
              </button>

              <button
                onClick={() => setActiveTab("timeline")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === "timeline" ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 shadow-xs" : "text-slate-400 hover:text-slate-950 dark:hover:text-slate-250 cursor-pointer"
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Incidents Log
              </button>
            </div>
          )}

          <div className="flex items-center gap-3">
            {isDecrypted ? (
              <button
                onClick={handleLockdown}
                className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 hover:opacity-90 active:scale-95 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border border-rose-100 dark:border-rose-900/40"
              >
                <Lock className="w-3.5 h-3.5" /> Lock Security Tab
              </button>
            ) : (
              <button
                onClick={() => setViewMode("landing")}
                className="px-3.5 py-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
              >
                Back to Pitch
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Responsive mobile tab sub-menu (rendered if Decrypted safety dashboard is unlocked) */}
      {isDecrypted && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800/80 p-2 overflow-x-auto flex gap-1.5 scrollbar-thin scrollbar-track-transparent">
          {[
            { id: "notes", text: "Notebook", icon: BookOpen },
            { id: "insights", text: "Wellness Indices", icon: TrendingUp },
            { id: "contacts", text: "Allies Circle", icon: Heart },
            { id: "safephrases", text: "Code Words", icon: Shield },
            { id: "locations", text: "Sanctuaries", icon: MapPin },
            { id: "timeline", text: "Timeline Incidents", icon: Trash2 },
          ].map((item) => {
            const IconEl = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-[10.5px] font-bold shrink-0 flex items-center gap-1.5 transition-all outline-none ${
                  activeTab === item.id 
                    ? "bg-slate-100 dark:bg-slate-950 dark:text-slate-50 text-slate-950 border border-slate-200 dark:border-slate-850" 
                    : "text-slate-400 hover:text-slate-950"
                }`}
              >
                <IconEl className="w-3.5 h-3.5" /> {item.text}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Framework Content Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 flex flex-col relative z-10 select-text">
        
        {/* Render Active View Router block */}
        <div className="flex-1">
          {activeTab === "notes" && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
              
              {/* Desktop Sidebar: True authentic productivity navigation */}
              <div className="space-y-5 lg:col-span-1">
                
                {/* Search document container */}
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search documents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850/80 rounded-xl pl-9 pr-4 py-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all dark:text-slate-50 text-slate-900"
                  />
                </div>

                {/* Subfolders list category select */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-4.5 rounded-2xl shadow-xs space-y-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold block">Notebook Categories</span>
                  
                  <nav className="space-y-1.5">
                    {[
                      { id: "All", text: "📂 All Notebook Logs", count: notes.filter(n => !n.isArchived).length },
                      { id: "Personal", text: "📁 Personal Reflections", count: notes.filter(n => !n.isArchived && n.category === "Personal").length },
                      { id: "Shopping", text: "🛒 Culinary Lists", count: notes.filter(n => !n.isArchived && n.category === "Shopping").length },
                      { id: "Ideas", text: "💡 Ideas Inbox", count: notes.filter(n => !n.isArchived && n.category === "Ideas").length },
                      { id: "Reminders", text: "🔔 Schedules & Alarms", count: notes.filter(n => !n.isArchived && n.category === "Reminders").length },
                      { id: "Archived", text: "📦 Archived Journals", count: notes.filter(n => n.isArchived).length },
                    ].map((folder) => (
                      <button
                        key={folder.id}
                        onClick={() => setSelectedFolder(folder.id as any)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                          selectedFolder === folder.id 
                            ? "bg-slate-50 dark:bg-slate-800 dark:text-slate-50 text-slate-950 font-extrabold" 
                            : "text-slate-500 dark:text-slate-400 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-slate-200"
                        }`}
                      >
                        <span className="truncate">{folder.text}</span>
                        <span className="text-[9px] bg-slate-100 dark:bg-slate-950 text-slate-450 dark:text-slate-500 px-1.5 py-0.5 rounded-md font-bold font-mono">{folder.count}</span>
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Highly authentic Mindfulness / Calm-style helper card */}
                <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/10 dark:border-emerald-500/5 p-5 rounded-2xl relative shadow-xs">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] uppercase font-mono tracking-wider">
                    <Activity className="w-3.5 h-3.5 animate-pulse" /> Self-Reflection Core
                  </div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 mt-2">Mindful Journaling Prompts</h4>
                  <p className="text-[10px] text-slate-450 dark:text-slate-400 leading-relaxed mt-1.5">
                    "Write down three small details that brought you inner peace during quiet morning tea." Focus on slow, rhythmic, abdominal breathing exercises.
                  </p>
                </div>

              </div>

              {/* Central Grid: Documents view */}
              <div className="lg:col-span-3 space-y-6">
                
                {/* Header section with add prompt */}
                <div className="flex justify-between items-center gap-4 flex-wrap">
                  <div>
                    <h2 className="text-xl font-black text-slate-950 dark:text-slate-50 flex items-center gap-2 tracking-tight">
                      {selectedFolder === "Archived" ? "Archived Logs Library" : `${selectedFolder} Reflections`}
                    </h2>
                    <span className="text-[11px] text-slate-450 dark:text-slate-400 block font-normal">
                      {selectedFolder === "Archived" 
                        ? "Browse preserved files catalog." 
                        : "Focus on everyday micro-journals to evaluate internal energy indexes."}
                    </span>
                  </div>

                  {selectedFolder !== "Archived" && (
                    <button
                      onClick={openNewNoteCreator}
                      className="px-4 py-2.5 bg-slate-950 dark:bg-slate-50 text-white dark:text-slate-950 hover:opacity-90 active:scale-95 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-4 h-4" /> Create Journal Note
                    </button>
                  )}
                </div>

                {/* Pinned documents shelf (only if there are pinned active notebook listings) */}
                {selectedFolder !== "Archived" && pinnedNotesList.length > 0 && (
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono tracking-widest text-slate-450 uppercase block font-bold">Pinned Documents</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {pinnedNotesList.map((note) => (
                        <div
                          key={note.id}
                          onClick={() => handleNoteClick(note)}
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-5 rounded-[20px] shadow-xs cursor-pointer hover:border-emerald-300 dark:hover:border-emerald-900/60 hover:scale-[1.01] transition-all relative group flex flex-col justify-between min-h-36"
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between gap-3 items-start">
                              <h3 className="font-extrabold text-sm tracking-tight text-slate-950 dark:text-slate-50 line-clamp-1">{note.title || "Untitled Reflection"}</h3>
                              <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={(e) => togglePinNote(note.id, e)}
                                  className="text-emerald-555 p-1 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-md"
                                  title="Unpin Note"
                                >
                                  <Pin className="w-3.5 h-3.5 fill-emerald-550" />
                                </button>
                                <button
                                  onClick={(e) => archiveNote(note.id, e)}
                                  className="text-slate-400 hover:text-emerald-500 p-1 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-md"
                                  title="Archive Note"
                                >
                                  <Archive className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={(e) => deleteNote(note.id, e)}
                                  className="text-slate-400 hover:text-rose-500 p-1 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-md"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-440 line-clamp-3 leading-relaxed">{note.content}</p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-850/50 flex justify-between items-center text-[10px] text-slate-400">
                            <span>{new Date(note.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                            <span className="text-[9px] bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 px-2 rounded-full font-mono font-bold uppercase">{note.category}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Normal documents shelf */}
                <div className="space-y-3">
                  {selectedFolder !== "Archived" && pinnedNotesList.length > 0 && (
                    <span className="text-[10px] font-mono tracking-widest text-slate-450 uppercase block font-bold">Recent reflections</span>
                  )}
                  {filteredNotes.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-[24px] space-y-2">
                      <FolderOpen className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-xs text-slate-400 italic">No notes recorded under {selectedFolder} folder yet.</p>
                      {selectedFolder !== "Archived" && (
                        <button
                          onClick={openNewNoteCreator}
                          className="text-xs text-emerald-500 hover:underline font-bold cursor-pointer"
                        >
                          Draft one now
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {(selectedFolder === "Archived" ? filteredNotes : standardNotesList).map((note) => (
                        <div
                          key={note.id}
                          onClick={() => handleNoteClick(note)}
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-5 rounded-[20px] shadow-xs cursor-pointer hover:border-slate-350 dark:hover:border-slate-800 hover:scale-[1.01] transition-all relative group flex flex-col justify-between min-h-36"
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between gap-3 items-start">
                              <h3 className="font-extrabold text-sm tracking-tight text-slate-950 dark:text-slate-50 line-clamp-1">{note.title || "Untitled Diary"}</h3>
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                {note.isArchived ? (
                                  <button
                                    onClick={(e) => restoreNote(note.id, e)}
                                    className="text-slate-400 hover:text-emerald-500 p-1 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-md"
                                    title="Restore from Archive"
                                  >
                                    <Archive className="w-3.5 h-3.5" />
                                  </button>
                                ) : (
                                  <>
                                    <button
                                      onClick={(e) => togglePinNote(note.id, e)}
                                      className="text-slate-400 hover:text-emerald-500 p-1 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-md"
                                    >
                                      <Pin className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={(e) => archiveNote(note.id, e)}
                                      className="text-slate-400 hover:text-emerald-500 p-1 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-md"
                                      title="Archive"
                                    >
                                      <Archive className="w-3.5 h-3.5" />
                                    </button>
                                  </>
                                )}
                                <button
                                  onClick={(e) => deleteNote(note.id, e)}
                                  className="text-slate-400 hover:text-rose-500 p-1 hover:bg-slate-100 dark:hover:bg-slate-950"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-450 line-clamp-3 leading-relaxed">{note.content}</p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-850/50 flex justify-between items-center text-[10px] text-slate-400">
                            <span>{new Date(note.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                            <span className="text-[9px] bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 px-2 rounded-full font-mono font-bold uppercase">{note.category}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* Secure Unlocked Safety Tab Routers */}
          {activeTab === "insights" && isDecrypted && (
            <WellnessInsights
              notes={notes}
              behaviorAuditResult={behaviorAuditResult}
              isRunningBehaviorAudit={isRunningBehaviorAudit}
              runBehaviorAudit={runBehaviorAudit}
              alertLogs={alertLogs}
            />
          )}

          {activeTab === "contacts" && isDecrypted && (
            <SafetyAllies
              contacts={contacts}
              onAddContact={(contact) => {
                setContacts(prev => [...prev, { id: "c-" + Date.now(), ...contact }]);
              }}
              onRemoveContact={(id) => {
                setContacts(prev => prev.filter(c => c.id !== id));
              }}
            />
          )}

          {activeTab === "safephrases" && isDecrypted && (
            <SafeWords
              safePhrases={safePhrases}
              onAddPhrase={(text, desc) => {
                setSafePhrases(prev => [...prev, { id: "sp-" + Date.now(), phrase: text, isActive: true, description: desc }]);
              }}
              onRemovePhrase={(id) => {
                setSafePhrases(prev => prev.filter(p => p.id !== id));
              }}
              onTogglePhrase={(id) => {
                setSafePhrases(prev => prev.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p));
              }}
              customPin={customPin}
              setCustomPin={setCustomPin}
            />
          )}

          {activeTab === "locations" && isDecrypted && (
            <SanctuarySpots
              safeLocations={safeLocations}
              onAddLocation={(loc) => {
                setSafeLocations(prev => [...prev, { id: "sl-" + Date.now(), ...loc }]);
              }}
              onRemoveLocation={(id) => {
                setSafeLocations(prev => prev.filter(l => l.id !== id));
              }}
            />
          )}

          {activeTab === "timeline" && isDecrypted && (
            <ProgressionTimeline
              timelineItems={timelineItems}
              onAddTimelineItem={(item) => {
                setTimelineItems(prev => [{ id: "tl-" + Date.now(), ...item }, ...prev]);
              }}
            />
          )}

        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-6 border-t border-slate-200 dark:border-slate-850/60 relative z-10 text-center text-slate-400 text-[10px] font-mono leading-relaxed bg-white dark:bg-slate-950/80">
        Aura Reflect Study Journals Inc. © 2026. Sync status: live and verified.
      </footer>

      {/* NUMERIC PASSCODE INTRUSION MODAL LOCKER */}
      <PasscodeModal
        isOpen={showPasscodeModal}
        onClose={() => setShowPasscodeModal(false)}
        onSubmit={handlePasscodeSubmit}
      />

      {/* CENTRALIZED INTERACTION NOTE VIEW / EDIT DIALOG */}
      {isEditingNote && (
        <div className="fixed inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-3xl p-6 shadow-2xl space-y-5"
          >
            {/* Header toolbar */}
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-850">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                {selectedNote ? "View/Update Journal Note" : "Create New Diary Entry"}
              </span>
              <button
                onClick={() => setIsEditingNote(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800/80 shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Editing fields */}
            <form onSubmit={(e) => {
              e.preventDefault();
              handleSaveNote(noteTitle, noteContent, noteCategory, noteColor, selectedNote?.isPinned || false, selectedNote?.id);
              setIsEditingNote(false);
            }} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="text-[9px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Journal Title</label>
                  <input
                    type="text"
                    required
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder="e.g. Shopping checklist & afternoon schedules"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs font-bold focus:outline-none dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-[9px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Folder Category</label>
                  <select
                    value={noteCategory}
                    onChange={(e) => setNoteCategory(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-2 py-2.5 text-xs font-semibold focus:outline-none dark:text-white"
                  >
                    <option value="Personal">Personal Reflections</option>
                    <option value="Shopping">Culinary Lists</option>
                    <option value="Ideas">Ideas Inbox</option>
                    <option value="Reminders">Schedules & Alarms</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[9px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Diary Reflections Text</label>
                <textarea
                  required
                  rows={8}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Today has been relatively quiet. We prepared basmati rice and cooking curry... If Aunt Radhika asks, tell her I forgot my notebook."
                  className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl p-3 text-xs leading-relaxed focus:outline-none resize-none font-serif dark:text-white"
                ></textarea>
              </div>

              {/* Covert safety index inspection (ONLY shown inside vault view modal if decrypted) */}
              {isDecrypted && selectedNote?.analysis && (
                <div className={`p-4 rounded-xl border space-y-2 text-xs ${getRiskBadgeClasses(selectedNote.analysis.riskLevel)}`}>
                  <div className="flex justify-between font-mono text-[9px] font-extrabold uppercase border-b border-slate-250/30 pb-1.5">
                    <span>Aura Threat Diagnostics Indicators</span>
                    <span>Confidence: {selectedNote.analysis.confidence}%</span>
                  </div>
                  <p className="font-extrabold">Risk state: {selectedNote.analysis.riskLevel} | Tone: {selectedNote.analysis.emotionalTone}</p>
                  <p className="text-[11px] leading-relaxed italic pr-4">"{selectedNote.analysis.explanation}"</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {selectedNote.analysis.detectedIndicators?.map((marker, mId) => (
                      <span key={mId} className="px-2 py-0.5 rounded bg-amber-500/10 text-[9px] font-mono border border-amber-500/20">{marker}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center gap-4 pt-3.5 border-t border-slate-100 dark:border-slate-850">
                {selectedNote && !selectedNote.isArchived && (
                  <button
                    type="button"
                    onClick={() => {
                      archiveNote(selectedNote.id);
                      setIsEditingNote(false);
                    }}
                    className="px-4.5 py-2.5 bg-slate-100 dark:bg-slate-950 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                  >
                    Archive Journal
                  </button>
                )}
                {selectedNote && selectedNote.isArchived && (
                  <button
                    type="button"
                    onClick={() => {
                      restoreNote(selectedNote.id);
                      setIsEditingNote(false);
                    }}
                    className="px-4.5 py-2.5 bg-emerald-50 dark:bg-emerald-950/20 hover:bg-emerald-100 text-emerald-600 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                  >
                    Restore to Notebook
                  </button>
                )}
                <div className="flex gap-2.5 ml-auto">
                  <button
                    type="button"
                    onClick={() => setIsEditingNote(false)}
                    className="px-4.5 py-2.5 text-slate-500 hover:text-slate-700 dark:hover:text-slate-350 text-xs font-bold cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-slate-950 dark:bg-slate-55 hover:bg-slate-950/90 dark:bg-white dark:hover:opacity-90 dark:text-slate-950 text-white font-extrabold text-xs rounded-xl cursor-pointer select-none transition-all active:scale-95"
                  >
                    Save Reflection Changes
                  </button>
                </div>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
