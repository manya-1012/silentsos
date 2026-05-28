import { Trash2, Users, CheckCircle2 } from "lucide-react";
import { useState, FormEvent } from "react";
import { TrustedContact } from "../types";

interface SafetyAlliesProps {
  contacts: TrustedContact[];
  onAddContact: (contact: Omit<TrustedContact, "id">) => void;
  onRemoveContact: (id: string) => void;
}

export default function SafetyAllies({
  contacts,
  onAddContact,
  onRemoveContact
}: SafetyAlliesProps) {
  const [newContactName, setNewContactName] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");
  const [newContactRel, setNewContactRel] = useState<TrustedContact["relationship"]>("Friend");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newContactName.trim() || !newContactPhone.trim()) return;
    onAddContact({
      name: newContactName.trim(),
      phone: newContactPhone.trim(),
      relationship: newContactRel
    });
    setNewContactName("");
    setNewContactPhone("");
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans text-slate-805 dark:text-slate-100">
      
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold text-slate-950 dark:text-slate-100 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-555" /> Trusted Contacts & Safe Allies Registry
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
          Configure trusted guardians to receive passive geolocation packets and secret distress reports. These proxies are completely disguised within ordinary kitchen or task contacts tags inside standard notebook modes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Add ally contact form */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl h-fit shadow-xs">
          <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Add Safe Companion</h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Companion Name</label>
              <input
                type="text"
                required
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                placeholder="e.g. Radhika Auntie"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Mobile Number (SMS Dispatch)</label>
              <input
                type="tel"
                required
                value={newContactPhone}
                onChange={(e) => setNewContactPhone(e.target.value)}
                placeholder="e.g. +91 98765 01234"
                className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-450 dark:text-slate-400 block mb-1 uppercase">Disguised Label</label>
              <select
                value={newContactRel}
                onChange={(e) => setNewContactRel(e.target.value as any)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-2.5 py-2.5 text-xs focus:outline-none"
              >
                <option value="Sibling">Sibling / Core Sibling</option>
                <option value="Friend">Trusted Friend / Companion</option>
                <option value="NGO">Women Welfare representative Desk</option>
                <option value="Mother">Mother / Motherly Ally</option>
                <option value="Doctor">Medical professional</option>
                <option value="Lawyer">Legal Consultant / Ally</option>
                <option value="Other">Standard Neighbor Co-helper</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-505 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer select-none transition-all active:scale-95 shadow"
            >
              Register Companion
            </button>
          </form>
        </div>

        {/* Right: Active grid */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Active safe circle ({contacts.length})</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contacts.map((c) => (
              <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-5 rounded-2xl flex items-center justify-between shadow-xs hover:border-slate-300 dark:hover:border-slate-800 transition-all group">
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100">{c.name}</h5>
                    <span className="text-[8px] font-mono border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 px-2 rounded-full uppercase text-slate-500 font-bold">{c.relationship}</span>
                  </div>
                  <p className="text-xs font-mono text-slate-400 mt-1">{c.phone}</p>
                </div>
                
                <button
                  onClick={() => onRemoveContact(c.id)}
                  className="text-slate-400 hover:text-rose-500 p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer transition-all"
                  title="Remove ally contact"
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
