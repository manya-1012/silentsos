import { KeyRound, ShieldAlert, ArrowRight, X } from "lucide-react";
import { useState, FormEvent } from "react";

interface PasscodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (pin: string) => boolean; // returns true if matches, false otherwise
}

export default function PasscodeModal({
  isOpen,
  onClose,
  onSubmit
}: PasscodeModalProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleNumClick = (num: string) => {
    setError(false);
    if (pin.length < 8) {
      setPin(prev => prev + num);
    }
  };

  const handleBackspace = () => {
    setError(false);
    setPin(prev => prev.slice(0, -1));
  };

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    setError(false);
    
    const isCorrect = onSubmit(pin);
    if (!isCorrect) {
      setError(true);
      setPin("");
      // Add subtle vibrate if API exists
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(100);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
      
      <div 
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-sm rounded-[24px] p-6 shadow-2xl relative space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button disguised as typical modal dismiss */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-2 rounded-full cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/60"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {/* Security Title header */}
        <div className="text-center space-y-2">
          <div className="w-11 h-11 bg-slate-100 dark:bg-slate-950 rounded-2xl flex items-center justify-center mx-auto text-slate-400 dark:text-slate-500">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-950 dark:text-slate-50">Sync Authentication</h4>
            <p className="text-[11px] text-slate-450 dark:text-slate-450 mt-1 max-w-xs mx-auto">
              Please input your 3 or 4-digit safety synchronization code to unlock secure records.
            </p>
          </div>
        </div>

        {/* Display Panel */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="password"
              readOnly
              value={pin}
              placeholder="••••••••"
              className={`w-full bg-slate-50 dark:bg-slate-950 text-center tracking-[12px] font-mono text-lg font-bold border rounded-2xl py-3 px-4 focus:outline-none ${
                error 
                  ? "border-rose-500 text-rose-500 animate-shake focus:ring-0" 
                  : "border-slate-200 dark:border-slate-850 text-slate-950 dark:text-slate-50 focus:ring-1 focus:ring-slate-350 dark:focus:ring-slate-750"
              }`}
            />
            {error && (
              <span className="absolute -bottom-5 inset-x-0 text-center text-[10px] text-rose-500 font-semibold flex items-center justify-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" /> Code mismatch. Logging access parameters.
              </span>
            )}
          </div>

          {/* Core Num Pad Grid */}
          <div className="grid grid-cols-3 gap-2 pt-2.5">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleNumClick(num)}
                className="py-3 bg-slate-50/50 hover:bg-slate-105 active:bg-slate-100 dark:bg-slate-950/40 dark:hover:bg-slate-850 dark:active:bg-slate-950 border border-slate-200/40 dark:border-slate-900/40 hover:border-slate-300 dark:hover:border-slate-800 text-sm font-bold rounded-xl cursor-pointer select-none text-slate-800 dark:text-slate-100 transition-colors"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={handleBackspace}
              className="py-3 scale-95 hover:scale-100 active:scale-95 text-[11px] font-semibold text-slate-450 dark:text-slate-450 rounded-xl cursor-pointer select-none transition-all"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => handleNumClick("0")}
              className="py-3 bg-slate-50/50 hover:bg-slate-105 active:bg-slate-100 dark:bg-slate-950/40 dark:hover:bg-slate-850 dark:active:bg-slate-950 border border-slate-200/40 dark:border-slate-900/40 hover:border-slate-300 dark:hover:border-slate-800 text-sm font-bold rounded-xl cursor-pointer select-none text-slate-800 dark:text-slate-100 transition-colors"
            >
              0
            </button>
            <button
              type="submit"
              disabled={pin.length < 3}
              className="py-3 bg-emerald-600 hover:bg-emerald-555 text-white flex items-center justify-center rounded-xl cursor-pointer select-none text-sm transition-all active:scale-95 disabled:opacity-40"
            >
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
