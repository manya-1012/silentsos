import { 
  Shield, Sparkles, TrendingUp, AlertOctagon, CheckCircle2, 
  Info, Compass, Activity, RefreshCw 
} from "lucide-react";
import { Note, DashboardMetric } from "../types";

interface WellnessInsightsProps {
  notes: Note[];
  behaviorAuditResult: any;
  isRunningBehaviorAudit: boolean;
  runBehaviorAudit: () => void;
  alertLogs: any[];
}

export default function WellnessInsights({
  notes,
  behaviorAuditResult,
  isRunningBehaviorAudit,
  runBehaviorAudit,
  alertLogs
}: WellnessInsightsProps) {
  
  return (
    <div className="space-y-6 animate-fade-in font-sans text-slate-800 dark:text-slate-100">
      {/* Introduction Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <h3 className="text-base md:text-lg font-bold text-slate-950 dark:text-slate-50 flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-500" /> Secure Emotional Analyzer & Safety Mapping
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            SilentSOS performs state-of-the-art passive contextual evaluation. By cross-referencing your grocery directives, cooking entries, and private notes, the system outlines cognitive indicators, safety margins, and quiet distress peaks.
          </p>
        </div>
        
        <button
          id="btn-trigger-audit-rec"
          onClick={runBehaviorAudit}
          disabled={isRunningBehaviorAudit}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50 self-start md:self-center shrink-0 transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          {isRunningBehaviorAudit ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Audit Running...
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" /> Re-Evaluate Safety Index
            </>
          )}
        </button>
      </div>

      {/* Behavior Analysis Cards Grid */}
      {behaviorAuditResult ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Overall Risk Gauge Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">System Wellness Vector</span>
              <h4 className={`text-2xl font-extrabold tracking-tight mt-1.5 flex items-center gap-2 ${
                behaviorAuditResult.riskLevel === "High Risk" ? "text-rose-500" :
                behaviorAuditResult.riskLevel === "Concerning" ? "text-amber-550 dark:text-amber-400" : "text-emerald-500"
              }`}>
                <Activity className="w-5 h-5 animate-pulse" /> {behaviorAuditResult.riskLevel}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                The neural safety mapping has evaluated your collective notebooks as a <strong className="text-slate-700 dark:text-slate-300 font-semibold">{behaviorAuditResult.riskLevel.toLowerCase()}</strong> classification tier.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-500">Scanning Confidence</span>
                <span className="text-emerald-500 font-bold">{behaviorAuditResult.confidence}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${behaviorAuditResult.confidence}%` }}></div>
              </div>
            </div>
          </div>

          {/* Clinical Insights Observations */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl md:col-span-2 space-y-4 shadow-xs">
            <h4 className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-505" /> Cognitive Pattern Insights
            </h4>
            
            <ul className="space-y-3">
              {behaviorAuditResult.insights?.map((insight: string, idx: number) => (
                <li key={idx} className="flex gap-2.5 text-xs leading-relaxed text-slate-650 dark:text-slate-350">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-550 dark:bg-emerald-400 mt-1.5 shrink-0"></span>
                  <span>{insight}</span>
                </li>
              ))}
            </ul>

            {behaviorAuditResult.timelineSuggest && (
              <div className="p-3 bg-emerald-500/5 dark:bg-emerald-400/5 border border-emerald-500/10 rounded-xl flex gap-2.5 items-start text-xs text-emerald-600 dark:text-emerald-400">
                <Info className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                <div className="space-y-0.5">
                  <strong className="font-bold">Automated Shelter Suggestion:</strong>
                  <p className="text-[11px] text-slate-500 dark:text-slate-450 leading-relaxed font-normal">{behaviorAuditResult.timelineSuggest}</p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom indicators Cards */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl space-y-4 shadow-xs">
            <h5 className="text-[10px] font-bold font-mono text-slate-450 uppercase tracking-widest">Active Psychological Markers</h5>
            <div className="flex flex-wrap gap-1.5">
              {behaviorAuditResult.emotionalIndicators?.map((val: string, k: number) => (
                <span key={k} className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-650 dark:text-emerald-400 font-bold text-[9px] uppercase border border-emerald-100 dark:border-emerald-900/30">
                  {val}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl md:col-span-2 space-y-4 shadow-xs">
            <h5 className="text-[10px] font-bold font-mono text-slate-455 uppercase tracking-widest">Observable Behavioral Signatures</h5>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-650 dark:text-slate-350">
              {behaviorAuditResult.behavioralMarkers?.map((val: string, k: number) => (
                <li key={k} className="flex gap-2 bg-slate-50 dark:bg-slate-950/50 p-2.5 rounded-lg border border-slate-200/50 dark:border-slate-850">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      ) : (
        <div className="text-center py-12 text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-2 text-slate-300" />
          <p className="text-xs">Gathering text dynamics indices...</p>
        </div>
      )}

      {/* Stress peaks chart block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs">
          <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Aura Emotional Tension curve</h4>
          <div className="w-full h-44 bg-slate-50 dark:bg-slate-950 rounded-xl relative p-3 border border-slate-200/40 dark:border-slate-900/60">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
              <path d="M 5,45 Q 20,40 35,30 T 65,15 T 95,5 L 95,50 L 5,50 Z" fill="rgba(16, 185, 129, 0.08)" />
              <path d="M 5,45 Q 20,40 35,30 T 65,15 T 95,5" fill="none" stroke="#10b981" strokeWidth="2.5" />
              <circle cx="95" cy="5" r="2.5" fill="#10b981" />
            </svg>
            <div className="absolute bottom-2 inset-x-4 flex justify-between text-[8px] font-mono text-slate-400">
              <span>May 22: Stable</span>
              <span>May 25: Isolation Shout</span>
              <span>May 28 (Peak): Escape Ready</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs">
          <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Absolute Safety Index probability</h4>
          <div className="w-full h-44 bg-slate-50 dark:bg-slate-950 rounded-xl relative p-3 border border-slate-200/40 dark:border-slate-900/60">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
              <path d="M 5,5 Q 20,8 35,18 T 65,30 T 95,45 L 95,50 L 5,50 Z" fill="rgba(16, 185, 129, 0.08)" />
              <path d="M 5,5 Q 20,8 35,18 T 65,30 T 95,45" fill="none" stroke="#10b981" strokeWidth="2.5" />
            </svg>
            <div className="absolute bottom-2 inset-x-4 flex justify-between text-[8px] font-mono text-slate-400">
              <span>May 22: [98%] Secure</span>
              <span>May 25: [78%] Guarded</span>
              <span>May 28: [22%] Confinement</span>
            </div>
          </div>
        </div>

      </div>

      {/* Evidentiary Dispatch Logs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xs">
        <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Evidentiary Safety Event Records</h4>
        {alertLogs.length === 0 ? (
          <p className="text-slate-400 text-xs italic py-6 text-center">No active silent distress dispatches registered in this local notebook.</p>
        ) : (
          <div className="space-y-3.5">
            {alertLogs.map((log) => (
              <div key={log.id} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl text-xs space-y-2">
                <div className="flex justify-between items-center text-[10px] text-slate-450 border-b border-slate-200/55 dark:border-slate-900 pb-1.5">
                  <span className="font-mono text-emerald-500 font-extrabold uppercase">SILENT DISTRESS TELEMETRY TRANSMITTED</span>
                  <span>{new Date(log.timestamp).toLocaleString()}</span>
                </div>
                <p className="font-bold text-slate-900 dark:text-slate-100">Evaluated Entry: "{log.noteTitle}"</p>
                <p className="text-slate-500 dark:text-slate-400 italic">"{log.noteText}"</p>
                <div className="pt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] text-slate-400">
                  <span>GPS: Lat {log.location?.lat}, Lng {log.location?.lng}</span>
                  <span>•</span>
                  <span>Proxies: {log.notifiedContacts?.join(", ")}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
