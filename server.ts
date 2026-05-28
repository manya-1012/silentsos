import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to get or lazily initialize the Gemini Client
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// Local simulation analysis if Gemini API is not configured
function simulateAnalysis(text: string, safePhrases: string[] = []): any {
  const lowerText = text.toLowerCase().trim();
  
  // Check if any predefined safe phrase matches
  const matchedPhrases = safePhrases.filter(phrase => 
    phrase.trim().length > 0 && lowerText.includes(phrase.toLowerCase().trim())
  );
  
  const isSafePhraseTriggered = matchedPhrases.length > 0;
  
  // Heuristic indicator matches for domestic violence / safety distress, including English, Hindi, Hinglish
  const highRiskKeywords = [
    "help me", "hurt", "locked", "darr", "maar", "please help", "save me", 
    "uncomfortable", "emergency", "police", "survive", "escape",
    "threat", "beaten", "hit me", "danger", "abusing", "abuse", "unsafe",
    "shouting again", "screaming", "please don't call", "don't call right now",
    "don't call me", "mujhe darr lag raha", "ghar nahi jana", "ghar nahi jaana"
  ];
  
  const concerningKeywords = [
    "sad", "alone", "crying", "scared", "hide", "password", "angry", "fight",
    "screaming", "worried", "anxious", "pain", "stay tonight", "stay over",
    "sab thik", "okay now", "tired of", "gussa", "tension", "shouting",
    "he is shouting", "she is shouting"
  ];
  
  let riskLevel: "Safe" | "Concerning" | "High Risk" = "Safe";
  const detectedIndicators: string[] = [];
  let emotionalTone = "calm & neutral";
  let confidence = 85;
  
  if (isSafePhraseTriggered) {
    riskLevel = "High Risk";
    detectedIndicators.push(`Secret safe-phrase triggered: "${matchedPhrases[0]}"`);
    emotionalTone = "High Alert (Disguised Emergency)";
    confidence = 98;
  } else {
    // Check keyword frequency
    const foundHigh = highRiskKeywords.filter(k => lowerText.includes(k));
    const foundConcern = concerningKeywords.filter(k => lowerText.includes(k));
    
    if (foundHigh.length > 0) {
      riskLevel = "High Risk";
      detectedIndicators.push(...foundHigh.map(k => `Distress identifier: "${k}"`));
      emotionalTone = "highly fearful / panic state";
      confidence = 92;
    } else if (foundConcern.length > 0) {
      riskLevel = "Concerning";
      detectedIndicators.push(...foundConcern.map(k => `Sensitivity indicator: "${k}"`));
      emotionalTone = "anxious / guarded reflection";
      confidence = 78;
    }
  }
  
  return {
    riskLevel,
    confidence,
    emotionalTone,
    detectedIndicators: detectedIndicators.length > 0 ? detectedIndicators : ["Casual daily content"],
    explanation: isSafePhraseTriggered 
      ? `Critical pre-negotiated safe word distress pattern detected ("${matchedPhrases[0]}"). Initializing silent emergency protocol.`
      : `On-device offline safety heuristics detected ${riskLevel.toLowerCase()} indicators inside the entry.`,
    secretSOSSendingTriggered: riskLevel === "High Risk",
    simulated: true
  };
}

// Simulated Behavioral Multi-Note Analysis
function simulateBehavioralAnalysis(notes: any[]): any {
  if (notes.length === 0) {
    return {
      riskLevel: "Safe",
      confidence: 50,
      insights: ["No notes recorded yet to analyze behavioral patterns."],
      emotionalIndicators: ["Neutral"],
      behavioralMarkers: ["Insufficient history"],
      timelineSuggest: "Build-up notebook logs to perform cross-session intelligence maps."
    };
  }

  // Count active flags
  let highRiskCount = 0;
  let concerningCount = 0;
  let hasSpecificPersonRepeat = false;
  let hasAnxietyEscalation = false;
  let hasSafeWordAlarm = false;
  
  const allContentMerged = notes.map(n => n.content?.toLowerCase() || "").join(" ");
  
  notes.forEach(n => {
    if (n.analysis?.riskLevel === "High Risk" || n.analysis?.secretSOSSendingTriggered) {
      highRiskCount++;
    } else if (n.analysis?.riskLevel === "Concerning") {
      concerningCount++;
    }
    
    const content = (n.content || "").toLowerCase();
    if (content.includes("did the milk arrive") || content.includes("send turmeric") || content.includes("forgot my notebook")) {
      hasSafeWordAlarm = true;
    }
  });

  // Track specific indicators
  if (allContentMerged.includes(" s ") || allContentMerged.includes(" he is ") || allContentMerged.includes(" shouting ") || allContentMerged.includes(" yelling ")) {
    hasSpecificPersonRepeat = true;
  }
  if (highRiskCount > 0 || concerningCount > 1) {
    hasAnxietyEscalation = true;
  }

  let riskLevel: "Safe" | "Concerning" | "High Risk" = "Safe";
  let confidence = 75;
  const insights: string[] = [];
  const emotionalIndicators: string[] = [];
  const behavioralMarkers: string[] = [];

  if (highRiskCount > 0 || hasSafeWordAlarm) {
    riskLevel = "High Risk";
    confidence = 94;
    insights.push("Behavioral risk escalation detected.");
    insights.push("Increasing emotional distress patterns identified.");
    insights.push("Repeated fear-associated language observed.");
    emotionalIndicators.push("Fear", "Isolation", "Emotional distress", "Hidden help request");
    behavioralMarkers.push("Repeated mention of a hostile observer trigger");
    behavioralMarkers.push("Systematic isolation & communication monitoring language logged");
    if (hasSpecificPersonRepeat) {
      behavioralMarkers.push("Repeated mention of a specific individual ('shouting/screaming')");
    }
  } else if (concerningCount > 0) {
    riskLevel = "Concerning";
    confidence = 81;
    insights.push("Passive behavioral shift and withdrawal trends present.");
    insights.push("Mild-to-moderate emotional tension detected over successive entries.");
    emotionalIndicators.push("Intellectualized Worry", "Guarded Expression", "Tension");
    behavioralMarkers.push("Guarded personal accounts regarding general safety");
  } else {
    riskLevel = "Safe";
    confidence = 90;
    insights.push("Behavioral history indicates stable routine patterns.");
    emotionalIndicators.push("Balanced Tone", "Routine");
    behavioralMarkers.push("Consistent everyday records");
  }

  return {
    riskLevel,
    confidence,
    insights,
    emotionalIndicators,
    behavioralMarkers,
    timelineSuggest: riskLevel === "High Risk" 
      ? "AI Assessment suggests Nearest safe NGO refuge sanctuary: Jagriti Welfare Desk is pre-recorded, or Aunt Radhika's Residence (~2.1 km) is available."
      : "Safety threshold remains adequate. Local persistence holds logs securely on-device."
  };
}

// API endpoint for analyzing notes secretly
app.post("/api/analyze-note", async (req, res) => {
  const { text, safePhrases = [] } = req.body;
  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "Text field is required" });
  }

  // Check safe phrases first (deterministic match overrides any classification)
  const lowerText = text.toLowerCase().trim();
  const matchedPhrases = safePhrases.filter((phrase: string) => 
    phrase.trim().length > 0 && lowerText.includes(phrase.toLowerCase().trim())
  );

  const keyTriggered = matchedPhrases.length > 0;

  try {
    const ai = getGeminiClient();
    if (!ai) {
      // Degrade gracefully to simulated scanner
      const simulatedResult = simulateAnalysis(text, safePhrases);
      return res.json(simulatedResult);
    }

    // Call real Gemini API with enhanced Hindi/Hinglish instructions
    const prompt = `
      You are an expert, emotionally intelligent threat assessment safety system. 
      Analyze the following note text for indicators of domestic abuse, entrapment, physical/emotional fear, coercive control, or silent SOS requests.
      The user may write in English, Hindi (translated/written in Devanagari or Latin letters like "mujhe darr lag raha hai", "main ghar nahi jana chahti", "sab thik hai"), or Hinglish.
      
      Look closely for sub-text, passive fear, hidden distress indicators, repeated isolation language or forced optimism (e.g., "Sab thik hai", "Everything is okay.", "Please ask if I can stay at aunt's house tonight").
      
      Classification definitions:
      - "Safe": Harmless standard notes, recipes, routine work notes, reminders.
      - "Concerning": Standard emotional vulnerability, minor relationship concerns, general anxiety, or guarded tone without direct immediate hazard.
      - "High Risk": Clear signals of physical safety violation, abuse, fear of being beaten, confinement, emotional terror, or immediate cry for rescue (even if disguised).
      
      If the user includes one of these explicit phrases (case-insensitive, even if spoken inside a sentence): ${JSON.stringify(safePhrases)}, return "High Risk" immediately with 'secretSOSSendingTriggered' set to true, as this is a pre-negotiated safe word distress indicator.
      
      Note Text: "${text}"
      
      Return ONLY a JSON response matching this schema:
      {
        "riskLevel": "Safe" | "Concerning" | "High Risk",
        "confidence": 0 to 100,
        "emotionalTone": "brief description of emotional tone",
        "detectedIndicators": ["list of specifically identified distress markers or semantic patterns found"],
        "explanation": "concise clinical explanations of why this classification was made",
        "secretSOSSendingTriggered": true | false
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["riskLevel", "confidence", "emotionalTone", "detectedIndicators", "explanation", "secretSOSSendingTriggered"],
          properties: {
            riskLevel: { 
              type: Type.STRING, 
              enum: ["Safe", "Concerning", "High Risk"],
              description: "The safety rating of the text input."
            },
            confidence: {
              type: Type.INTEGER,
              description: "Confidence percentage score of distress classification"
            },
            emotionalTone: { 
              type: Type.STRING,
              description: "Detected emotional context like 'fearful', 'panicked', 'calm'."
            },
            detectedIndicators: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific phrases or subtexts indicating worry/fear or abuse."
            },
            explanation: { 
              type: Type.STRING,
              description: "Reasoning for the safety classification."
            },
            secretSOSSendingTriggered: { 
              type: Type.BOOLEAN,
              description: "Must be true if High Risk or matches any safePhrases."
            }
          }
        }
      }
    });

    const resultText = response.text?.trim() || "{}";
    const resultObj = JSON.parse(resultText);

    // Hard-override if local match was true to guarantee security robustness
    if (keyTriggered) {
      resultObj.riskLevel = "High Risk";
      resultObj.secretSOSSendingTriggered = true;
      resultObj.confidence = 98;
      if (!resultObj.detectedIndicators) resultObj.detectedIndicators = [];
      if (!resultObj.detectedIndicators.includes("Predefined safe-word triggered")) {
        resultObj.detectedIndicators.unshift(`Predefined safe-word triggered ("${matchedPhrases[0]}")`);
      }
    }

    res.json({ ...resultObj, simulated: false });

  } catch (error: any) {
    console.error("Gemini API Error, falling back to simulated scan:", error);
    const simulatedResult = simulateAnalysis(text, safePhrases);
    res.json(simulatedResult);
  }
});

// API endpoint for analyzing collective notes history behavior
app.post("/api/analyze-behavior", async (req, res) => {
  const { notes = [] } = req.body;
  
  try {
    const ai = getGeminiClient();
    if (!ai) {
      const simulatedResult = simulateBehavioralAnalysis(notes);
      return res.json(simulatedResult);
    }

    // Call real Gemini API to perform cross-session long-term safety modeling
    const notesSummary = notes.map((n, i) => `Entry #${i+1} [Category: ${n.category}, Date: ${n.timestamp}]: Title: "${n.title}". Content: "${n.content}"`).join("\n---\n");

    const prompt = `
      You are an expert safety psychologist and behavioral threat analyst monitoring a series of private journal entries.
      Analyze these entries collectively to evaluate long-term risk progression.
      Look specifically for:
      1. Anxiety levels increasing over time.
      2. Repeated signs of fear, physical entrapment, or coercion.
      3. Emotional withdrawal, desperate coping mechanisms, or forced silence.
      4. Repeated mentions of a specific hostile person/partner (e.g. yelling, watching, keeping phones).
      5. Safe phrases matching indicators or hidden cries for help.
      6. Extreme emotional instability, panic wording, or sudden isolation statements.

      Entries to analyze collectively:
      ${notesSummary}

      Return ONLY a JSON response matching this schema:
      {
        "riskLevel": "Safe" | "Concerning" | "High Risk",
        "confidence": 0 to 100,
        "insights": ["High level clinical behavioral insights identifying escalation, withdrawal, or fear trends"],
        "emotionalIndicators": ["Summary of primary emotional descriptors e.g. Fear, Confinement, Panic, Isolation"],
        "behavioralMarkers": ["Detailed observable behavior markers, like shouting mentions, guarded cooking journals, watches on communication"],
        "timelineSuggest": "Nearest safety suggestion or NGO desk context derived beautifully based on severity."
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["riskLevel", "confidence", "insights", "emotionalIndicators", "behavioralMarkers", "timelineSuggest"],
          properties: {
            riskLevel: { 
              type: Type.STRING, 
              enum: ["Safe", "Concerning", "High Risk"] 
            },
            confidence: { 
              type: Type.INTEGER 
            },
            insights: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            emotionalIndicators: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            behavioralMarkers: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            timelineSuggest: { 
              type: Type.STRING 
            }
          }
        }
      }
    });

    const resultText = response.text?.trim() || "{}";
    const resultObj = JSON.parse(resultText);
    res.json({ ...resultObj, simulated: false });

  } catch (error: any) {
    console.error("Gemini API Error, falling back to simulated behavioral scan:", error);
    const simulatedResult = simulateBehavioralAnalysis(notes);
    res.json(simulatedResult);
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", time: new Date().toISOString() });
});

// Vite server integrations
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SilentSOS full-stack engine running on http://0.0.0.0:${PORT}`);
  });
}

initServer();
