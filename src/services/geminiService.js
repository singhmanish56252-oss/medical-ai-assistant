// ============================================================
//  🤖 GEMINI AI SERVICE
//  Handles all AI calls: text medicine queries + image analysis
//  Uses Google Gemini 1.5 Flash (free tier)
// ============================================================

import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const isConfigured =
  API_KEY &&
  API_KEY !== 'YOUR_GEMINI_API_KEY_HERE' &&
  API_KEY.trim() !== '';

let genAI = null;
let model = null;
let visionModel = null;

if (isConfigured) {
  genAI = new GoogleGenerativeAI(API_KEY);
  model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  visionModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
}

// ── System context injected into every medicine query ──────────────────────
const MEDICINE_SYSTEM_PROMPT = `You are MedAI, a knowledgeable and empathetic AI medicine assistant. 
You provide accurate, helpful information about medicines. 

IMPORTANT RULES:
- Always recommend consulting a licensed healthcare professional for personal medical decisions
- Never diagnose or prescribe
- Be clear that dosage info is general/educational only
- Use plain language — avoid heavy jargon

When answering about a medicine, structure your response EXACTLY like this (use these exact headers):

**MEDICINE NAME**
[Full name and common brand names]

**WHAT IT'S USED FOR**
[Primary indications and therapeutic uses]

**HOW IT WORKS**
[Brief mechanism of action in simple terms]

**DOSAGE GUIDANCE (General)**
[Typical adult dosage ranges — general information only]

**PRECAUTIONS**
[Key warnings, contraindications, drug interactions]

**POSSIBLE SIDE EFFECTS**
• [Side effect 1]
• [Side effect 2]
• [Side effect 3]
[list the most important ones]

**SAFETY REMINDER**
[A brief reminder to consult a doctor/pharmacist]`;

// ── Text-based medicine query ──────────────────────────────────────────────
export async function askMedicineQuestion(question) {
  if (!isConfigured) {
    return getMockResponse(question);
  }

  try {
    const prompt = `${MEDICINE_SYSTEM_PROMPT}\n\nUser question: ${question}`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (err) {
    console.error('Gemini text error:', err);
    if (err.message?.includes('API_KEY')) {
      throw new Error('Invalid API key. Please check your VITE_GEMINI_API_KEY in the .env file.');
    }
    throw new Error('AI service temporarily unavailable. Please try again.');
  }
}

// ── Image-based medicine analysis ─────────────────────────────────────────
export async function analyzeMedicineImage(base64Data, mimeType = 'image/jpeg') {
  if (!isConfigured) {
    return getMockImageAnalysis();
  }

  const IMAGE_ANALYSIS_PROMPT = `You are an expert medicine label analyzer. Analyze this medicine image carefully.

Extract ALL visible information and respond in this EXACT JSON format:
{
  "medicineName": "Full medicine name or 'Not clearly visible'",
  "genericName": "Generic/active ingredient or 'Not found'",
  "manufacturer": "Manufacturer name or 'Not found'",
  "batchNumber": "Batch/Lot number or 'Not found'",
  "manufacturingDate": "Manufacturing date in format DD/MM/YYYY or 'Not found'",
  "expiryDate": "Expiry date in format DD/MM/YYYY or 'Not clearly visible'",
  "dosageStrength": "Strength (e.g., 500mg, 10mg/5ml) or 'Not found'",
  "dosageForm": "Tablet / Capsule / Syrup / Injection / Cream / Other",
  "storageInstructions": "Storage instructions or 'Not specified'",
  "uses": "Brief description of what this medicine is used for",
  "activeIngredients": "List of active ingredients or 'Not readable'",
  "expiryStatus": "VALID or EXPIRED or EXPIRING_SOON or UNCLEAR",
  "expiryWarning": "Specific warning message about expiry status",
  "additionalNotes": "Any other important information visible on the packaging",
  "confidence": "HIGH or MEDIUM or LOW (confidence in the analysis)"
}

Rules for expiryStatus:
- EXPIRED: if expiry date is in the past
- EXPIRING_SOON: if expires within 3 months from today (${new Date().toLocaleDateString('en-IN')})
- VALID: if expiry date is more than 3 months away
- UNCLEAR: if expiry date is not readable/visible

Return ONLY the JSON object, no extra text.`;

  try {
    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType,
      },
    };

    const result = await visionModel.generateContent([IMAGE_ANALYSIS_PROMPT, imagePart]);
    const response = await result.response;
    const text = response.text().trim();

    // Strip markdown code fences if present
    const jsonText = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();

    try {
      return JSON.parse(jsonText);
    } catch {
      // If JSON parse fails, return a structured error object
      return {
        medicineName: 'Could not parse response',
        expiryStatus: 'UNCLEAR',
        expiryWarning: 'Unable to analyze image. Please try a clearer photo.',
        confidence: 'LOW',
        rawResponse: text,
      };
    }
  } catch (err) {
    console.error('Gemini vision error:', err);
    throw new Error('Image analysis failed. Please ensure the image is clear and try again.');
  }
}

// ── Utility: convert File to base64 ──────────────────────────────────────
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // Strip the data:image/...;base64, prefix
      const base64 = reader.result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
  });
}

export { isConfigured };

// ── Fallback mock responses when API key is not set ────────────────────────
function getMockResponse(question) {
  return `**⚠️ API Key Not Configured**

To enable real AI responses, please:
1. Get a free Gemini API key from [aistudio.google.com](https://aistudio.google.com/app/apikey)
2. Open the \`.env\` file in your project root
3. Replace \`YOUR_GEMINI_API_KEY_HERE\` with your actual key
4. Restart the dev server

---

**Your question was:** "${question}"

Once configured, I'll provide detailed information about:
• Medicine uses and indications
• Dosage guidance (general information)
• Precautions and drug interactions
• Possible side effects
• Safety recommendations`;
}

function getMockImageAnalysis() {
  return {
    medicineName: 'API Key Required',
    genericName: 'Not configured',
    manufacturer: 'Not configured',
    batchNumber: 'N/A',
    manufacturingDate: 'N/A',
    expiryDate: 'N/A',
    dosageStrength: 'N/A',
    dosageForm: 'N/A',
    storageInstructions: 'N/A',
    uses: 'Configure your Gemini API key to enable image analysis.',
    activeIngredients: 'N/A',
    expiryStatus: 'UNCLEAR',
    expiryWarning: 'Please add your VITE_GEMINI_API_KEY to the .env file to enable AI image analysis.',
    additionalNotes: 'Visit aistudio.google.com to get a free API key.',
    confidence: 'LOW',
  };
}
