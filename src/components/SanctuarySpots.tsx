import { MapPin, Compass, Trash2 } from "lucide-react";
import { useState, FormEvent } from "react";
import { SafeLocation } from "../types";

interface SanctuarySpotsProps {
  safeLocations: SafeLocation[];
  onAddLocation: (loc: Omit<SafeLocation, "id">) => void;
  onRemoveLocation: (id: string) => void;
}

export default function SanctuarySpots({
  safeLocations,
  onAddLocation,
  onRemoveLocation
}: SanctuarySpotsProps) {
  const [newLocName, setNewLocName] = useState("");
  const [newLocAddress, setNewLocAddress] = useState("");
  const [newLocType, setNewLocType] = useState<SafeLocation["type"]>("NGO");
  const [newLocDist, setNewLocDist] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newLocName.trim() || !newLocAddress.trim()) return;
    onAddLocation({
      name: newLocName.trim(),
      address: newLocAddress.trim(),
      type: newLocType,
      distance: newLocDist.trim() || "Nearby"
    });
    setNewLocName("");
    setNewLocAddress("");
    setNewLocDist("");
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans text-slate-800 dark:text-slate-100">
      
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold text-slate-950 dark:text-slate-100 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-emerald-555" /> Sanctuary Spheres & Trusted Safe Shelters
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
          Pre-register quiet shelter locations (relatives' houses, certified NGO centers, friendly medical counters). If your passive distress index spikes, our backend flags the nearest coordinates to guide you safely.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Form: Add Sanctuary Location */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl h-fit shadow-xs">
          <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Add Safe Sanctuary</h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Location Label</label>
              <input
                type="text"
                required
                value={newLocName}
                onChange={(e) => setNewLocName(e.target.value)}
                placeholder="e.g. Aunt Radhika's Residence"
                className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Full Address</label>
              <input
                type="text"
                required
                value={newLocAddress}
                onChange={(e) => setNewLocAddress(e.target.value)}
                placeholder="e.g. Flat 104, Sector 15, Dwarka"
                className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Shelter Type</label>
                <select
                  value={newLocType}
                  onChange={(e) => setNewLocType(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-xl px-2 py-2.5 text-xs focus:outline-none"
                >
                  <option value="Relative's Home">Relative's Home</option>
                  <option value="NGO">NGO Refuge</option>
                  <option value="Safe House">Safe House</option>
                  <option value="Police Station">Police Station</option>
                  <option value="Other">Other Safe Spot</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Est. Distance</label>
                <input
                  type="text"
                  value={newLocDist}
                  onChange={(e) => setNewLocDist(e.target.value)}
                  placeholder="e.g. 1.8 km"
                  className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-505 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer transition-all active:scale-95 shadow"
            >
              Preserve Sanctuary
            </button>

          </form>
        </div>

        {/* Right: Active sanctuaries */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Safe sanctuary spheres ({safeLocations.length})</h4>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-600 dark:text-teal-400 border border-emerald-500/25 px-2.5 py-1 rounded-lg font-mono uppercase font-bold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 animate-pulse" /> Closest: Radhika Residence (1.8 km)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {safeLocations.map((loc) => (
              <div key={loc.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between shadow-xs relative overflow-hidden group hover:border-slate-300 dark:hover:border-slate-800 transition-all">
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 justify-between">
                    <h5 className="font-extrabold text-sm tracking-tight text-slate-950 dark:text-slate-50">{loc.name}</h5>
                    <span className="text-[8px] bg-slate-100 dark:bg-slate-950 px-2 border border-slate-200 dark:border-slate-800 py-0.5 rounded-full font-mono font-bold uppercase text-slate-500">{loc.type}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">{loc.address}</p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-850 flex justify-between items-center text-xs">
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 animate-pulse" /> Range: {loc.distance}
                  </span>
                  
                  <button
                    onClick={() => onRemoveLocation(loc.id)}
                    className="text-slate-400 hover:text-rose-500 p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer transition-all"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>

                {loc.id === "sl-1" && (
                  <div className="absolute top-0 right-0 h-1 w-20 bg-emerald-500"></div>
                )}

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
