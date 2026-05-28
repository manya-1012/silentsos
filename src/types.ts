export type RiskLevel = "Safe" | "Concerning" | "High Risk";

export interface NoteAnalysis {
  riskLevel: RiskLevel;
  confidence?: number;
  emotionalTone: string;
  detectedIndicators: string[];
  explanation: string;
  secretSOSSendingTriggered: boolean;
  analyzedAt: string;
  simulated?: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: "Personal" | "Shopping" | "Ideas" | "Reminders";
  isPinned: boolean;
  backgroundColor: string;
  timestamp: string;
  analysis?: NoteAnalysis;
  isAnalyzing?: boolean;
  isArchived?: boolean;
}

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
  relationship: "Mother" | "Friend" | "Lawyer" | "NGO" | "Doctor" | "Sibling" | "Other";
}

export interface SafePhrase {
  id: string;
  phrase: string;
  isActive: boolean;
  description: string;
}

export interface SafeLocation {
  id: string;
  name: string;
  address: string;
  type: "NGO" | "Police Station" | "Safe House" | "Relative's Home" | "Other";
  distance: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  details: string;
  riskTrend: RiskLevel;
}

export interface AlertLog {
  id: string;
  timestamp: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  noteId: string;
  noteTitle: string;
  noteText: string;
  riskRating: RiskLevel;
  notifiedContacts: string[];
  aiSummary: string;
  hasBeenInformed: boolean;
}

export interface DashboardMetric {
  date: string;
  stressScore: number; // 0-100%
  safetyValue: number; // 0-100%
}

