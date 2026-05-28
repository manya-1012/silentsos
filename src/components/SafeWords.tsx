import { Trash2, Key, HelpCircle } from "lucide-react";
import { useState, FormEvent } from "react";
import { SafePhrase } from "../types";

interface SafeWordsProps {
  safePhrases: SafePhrase[];
  onAddPhrase: (phrase: string, description: string) => void;
  onRemovePhrase: (id: string) => void;
  onTogglePhrase: (id: string) => void;
  customPin: string;
  setCustomPin: (pin: string) => void;
}

export default function SafeWords({
  safePhrases,
  onAddPhrase,
  onRemovePhrase,
  onTogglePhrase,
  customPin,
  setCustomPin
}: SafeWordsProps) {
  const [newPhrase, setNewPhrase] = useState("");
  const [newPhraseDesc, setNewPhraseDesc] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newPhrase.trim()) return;
    onAddPhrase(newPhrase.toLowerCase().trim(), newPhraseDesc.trim());
    setNewPhrase("");
    setNewPhraseDesc("");
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans text-slate-800 dark:text-slate-100">
      
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold text-slate-950 dark:text-slate-100 flex items-center gap-2">
          <Key className="w-5 h-5 text-emerald-555" /> Predefined Safe Words & Trigger Phrases
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
          Predefined code-words are harmless phrases you negotiated with your allies. Embedding them anywhere in a standard shopping list or dairy note immediately triggers silent dispatch protocols without flashing visual layout indicators.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Form */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl h-fit shadow-xs space-y-6">
          <div>
            <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Register Code Phrase</h4>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Safe phrase (lowercase sentence)</label>
                <input
                  type="text"
                  required
                  value={newPhrase}
                  onChange={(e) => setNewPhrase(e.target.value)}
                  placeholder="e.g. did the milk arrive?"
                  className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-455 dark:text-slate-400 block mb-1 uppercase">Muted Disguise explanation</label>
                <input
                  type="text"
                  value={newPhraseDesc}
                  onChange={(e) => setNewPhraseDesc(e.target.value)}
                  placeholder="e.g. Cookery item double check"
                  className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-505 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer transition-all active:scale-95 shadow"
              >
                Register Word Marker
              </button>
            </form>
          </div>

          {/* PIN custom setting */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <h5 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">Vault PIN Settings</h5>
            <div>
              <label className="text-[10px] font-bold text-slate-450 dark:text-slate-450 block mb-1 uppercase">Custom decryption PIN</label>
              <input
                type="text"
                maxLength={8}
                value={customPin}
                onChange={(e) => setCustomPin(e.target.value.trim())}
                placeholder="112"
                className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-2.5 text-xs font-mono font-bold tracking-widest focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <p className="text-[10px] text-slate-450 dark:text-slate-450 leading-normal mt-2.5">
                Configure your custom 3 or 4-digit synchronize code. This overrides default PIN '112' that opens safety panels from lock screen.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Active words */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Active safe words matching ({safePhrases.length})</h4>
          
          <div className="space-y-3">
            {safePhrases.map((phrase) => (
              <div key={phrase.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-4.5 rounded-2xl flex items-center justify-between shadow-xs hover:border-slate-350 dark:hover:border-slate-800 transition-all">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 dark:bg-emerald-400/5 px-2.5 py-1 rounded-lg border border-emerald-500/10 dark:border-emerald-900/30">
                      "{phrase.phrase}"
                    </span>
                    <button
                      onClick={() => onTogglePhrase(phrase.id)}
                      className={`px-2 py-0.5 rounded text-[8px] tracking-wider font-extrabold uppercase font-mono border cursor-pointer ${
                        phrase.isActive 
                          ? "bg-emerald-100/50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50" 
                          : "bg-slate-50 text-slate-400 border-slate-200 dark:bg-slate-900 dark:border-slate-850"
                      }`}
                    >
                      {phrase.isActive ? "● Match Active" : "Suspended"}
                    </button>
                  </div>
                  <p className="text-xs text-slate-450 dark:text-slate-400 font-normal italic">Covert cover: {phrase.description}</p>
                </div>

                <button
                  onClick={() => onRemovePhrase(phrase.id)}
                  className="text-slate-400 hover:text-rose-500 p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer transition-all"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
