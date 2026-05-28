import { Calendar, Heart, Archive, Plus, Shield, RefreshCw } from "lucide-react";
import { useState, FormEvent } from "react";
import { TimelineItem } from "../types";

interface ProgressionTimelineProps {
  timelineItems: TimelineItem[];
  onAddTimelineItem: (item: Omit<TimelineItem, "id">) => void;
}

export default function ProgressionTimeline({
  timelineItems,
  onAddTimelineItem
}: ProgressionTimelineProps) {
  const [newTitle, setNewTitle] = useState("");
  const [newDetails, setNewDetails] = useState("");
  const [newRiskTrend, setNewRiskTrend] = useState<TimelineItem["riskTrend"]>("Safe");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTimelineItem({
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      title: newTitle.trim(),
      details: newDetails.trim(),
      riskTrend: newRiskTrend
    });
    setNewTitle("");
    setNewDetails("");
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans text-slate-800 dark:text-slate-100">
      
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold text-slate-950 dark:text-slate-100 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-555" /> Safety & Legal Evidence Timeline Log
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
          This chronological timeline records progressive domestic risk occurrences and behavioral flags. It serves as an immutable, easily exportable evidentiary transcript for family lawyers, protective NGOs, or legal councils.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Add manually form */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl h-fit shadow-xs">
          <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Log Incident File</h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Occurrence Event Header</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Obtrusive search of communications device"
                className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-455 dark:text-slate-400 block mb-1 uppercase">Detailed evidence notes</label>
              <textarea
                required
                rows={3}
                value={newDetails}
                onChange={(e) => setNewDetails(e.target.value)}
                placeholder="e.g. Verbal threats made regarding contacting my family after I locked myself in the pantry."
                className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none resize-none"
              ></textarea>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-455 dark:text-slate-400 block mb-1 uppercase">Relative Risk Rating</label>
              <select
                value={newRiskTrend}
                onChange={(e) => setNewRiskTrend(e.target.value as any)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-2 py-2.5 text-xs focus:outline-none"
              >
                <option value="Safe">Stable / Standard Routine</option>
                <option value="Concerning">Concerning / Heavy Tension</option>
                <option value="High Risk">Severe Threat / Intimidation Peak</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-505 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer active:scale-95 transition-all shadow"
            >
              Commit Incident to Timeline
            </button>
          </form>
        </div>

        {/* Right Active Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Chronological Safety Logbook ({timelineItems.length})</h4>
          
          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4.5 pl-6 space-y-8 py-2">
            {timelineItems.map((item) => (
              <div key={item.id} className="relative group">
                
                {/* Visual Circle marker tag */}
                <div className={`absolute -left-[30px] top-1.5 w-4 h-4 rounded-full border-2 bg-white dark:bg-slate-950 flex items-center justify-center shrink-0 ${
                  item.riskTrend === "High Risk" ? "border-rose-500" :
                  item.riskTrend === "Concerning" ? "border-amber-500" : "border-emerald-500"
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    item.riskTrend === "High Risk" ? "bg-rose-500" :
                    item.riskTrend === "Concerning" ? "bg-amber-500" : "bg-emerald-500"
                  }`}></div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-5 rounded-2xl shadow-xs space-y-2 hover:border-slate-300 dark:hover:border-slate-800 transition-all">
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 dark:border-slate-850 pb-2 mb-1.5">
                    <span className="text-[10px] font-mono font-bold text-slate-400">{item.date}</span>
                    <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded-lg border uppercase ${
                      item.riskTrend === "High Risk" ? "bg-rose-50 dark:bg-rose-950/20 text-rose-650 dark:text-rose-450 border-rose-100 dark:border-rose-900/40" :
                      item.riskTrend === "Concerning" ? "bg-amber-50 dark:bg-amber-950/20 text-amber-650 dark:text-amber-450 border-amber-100 dark:border-amber-900/40" :
                      "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-650 dark:text-emerald-450 border-emerald-100 dark:border-emerald-900/40"
                    }`}>
                      {item.riskTrend}
                    </span>
                  </div>

                  <h5 className="font-extrabold text-sm tracking-tight text-slate-950 dark:text-slate-50">{item.title}</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">{item.details}</p>

                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
