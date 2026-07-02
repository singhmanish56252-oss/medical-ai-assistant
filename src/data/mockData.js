// Mock data layer for all modules
export const mockUser = {
  id: 'u001',
  name: 'Arjun Singh',
  email: 'arjun.singh@email.com',
  role: 'patient',
  age: 32,
  gender: 'Male',
  bloodGroup: 'B+',
  phone: '+91 98765 43210',
  address: 'New Delhi, India',
  avatar: 'AS',
  conditions: ['Hypertension', 'Type 2 Diabetes'],
  allergies: ['Penicillin', 'Shellfish'],
  emergencyContact: { name: 'Priya Singh', phone: '+91 98765 11111', relation: 'Spouse' },
};

export const mockVitals = {
  bpReadings: [
    { date: '2026-06-16', systolic: 138, diastolic: 88 },
    { date: '2026-06-17', systolic: 135, diastolic: 85 },
    { date: '2026-06-18', systolic: 142, diastolic: 90 },
    { date: '2026-06-19', systolic: 130, diastolic: 82 },
    { date: '2026-06-20', systolic: 128, diastolic: 80 },
    { date: '2026-06-21', systolic: 132, diastolic: 84 },
    { date: '2026-06-22', systolic: 125, diastolic: 78 },
  ],
  sugarReadings: [
    { date: '2026-06-16', fasting: 126, postMeal: 185 },
    { date: '2026-06-17', fasting: 118, postMeal: 172 },
    { date: '2026-06-18', fasting: 132, postMeal: 198 },
    { date: '2026-06-19', fasting: 115, postMeal: 165 },
    { date: '2026-06-20', fasting: 110, postMeal: 158 },
    { date: '2026-06-21', fasting: 122, postMeal: 178 },
    { date: '2026-06-22', fasting: 108, postMeal: 152 },
  ],
  weight: 78,
  height: 175,
  bmi: 25.5,
  heartRate: 74,
  oxygenLevel: 97,
  temperature: 98.4,
};

export const mockSymptomAnalysis = (symptoms) => ({
  diseases: [
    { name: 'Viral Upper Respiratory Infection', confidence: 87, severity: 'mild', description: 'Common cold-like illness caused by viral infection of upper airways.' },
    { name: 'Seasonal Allergic Rhinitis', confidence: 72, severity: 'mild', description: 'Allergic reaction to airborne pollens causing nasal symptoms.' },
    { name: 'Influenza (Flu)', confidence: 45, severity: 'moderate', description: 'Contagious respiratory illness caused by influenza viruses.' },
    { name: 'COVID-19', confidence: 28, severity: 'moderate', description: 'Respiratory illness caused by SARS-CoV-2 virus.' },
  ],
  recommendations: ['Rest and adequate hydration', 'Monitor temperature', 'Consult a physician if fever exceeds 103°F'],
  urgency: 'non-urgent',
});

export const mockChatResponses = {
  default: "I'm MedAI Assistant, your 24/7 healthcare companion. I can help you with medicine information, diet recommendations, first-aid guidance, and general health queries. How can I assist you today?",
  medicine: "Based on your query, here's what you should know: Always take medicines as prescribed by your doctor. Never self-medicate without professional advice. Would you like specific information about a medicine's dosage, side effects, or interactions?",
  diet: "For a balanced diet, focus on:\n• **Fruits & Vegetables**: 5 servings daily\n• **Whole Grains**: Brown rice, oats, quinoa\n• **Lean Proteins**: Fish, legumes, poultry\n• **Healthy Fats**: Nuts, olive oil, avocado\n• **Hydration**: 8-10 glasses of water daily\n\nWould you like a personalized diet plan?",
  firstaid: "For basic first aid:\n• **Cuts**: Clean with water, apply antiseptic, cover with bandage\n• **Burns**: Cool under running water for 10 minutes\n• **Choking**: Perform Heimlich maneuver\n• **Heart Attack**: Call 112 immediately, keep calm, loosen clothing\n\n⚠️ Always call emergency services for serious injuries.",
  diabetes: "Managing diabetes effectively:\n• Monitor blood sugar regularly\n• Take medications as prescribed\n• Follow a low-glycemic diet\n• Exercise 30 minutes daily\n• Regular HbA1c tests every 3 months\n• Foot care is essential\n\nYour current readings suggest your sugar levels need attention. Shall I show your trend analysis?",
};

export const mockDiseaseModels = {
  diabetes: (inputs) => {
    const score = (inputs.glucose > 140 ? 30 : 10) + (inputs.bmi > 30 ? 25 : 5) + (inputs.age > 45 ? 20 : 5) + (inputs.familyHistory ? 15 : 0) + (inputs.hbA1c > 6.5 ? 30 : 5);
    const risk = score > 70 ? 'high' : score > 40 ? 'medium' : 'low';
    return { risk, score: Math.min(score, 95), probability: (Math.min(score, 95) / 100).toFixed(2), factors: ['Glucose level', 'BMI', 'Age', 'Family history', 'HbA1c'] };
  },
  heart: (inputs) => {
    const score = (inputs.age > 50 ? 25 : 10) + (inputs.cholesterol > 240 ? 30 : 5) + (inputs.bp > 140 ? 20 : 5) + (inputs.smoker ? 20 : 0) + (inputs.diabetes ? 10 : 0);
    const risk = score > 65 ? 'high' : score > 35 ? 'medium' : 'low';
    return { risk, score: Math.min(score, 95), probability: (Math.min(score, 95) / 100).toFixed(2), factors: ['Age', 'Cholesterol', 'Blood Pressure', 'Smoking', 'Diabetes'] };
  },
  kidney: (inputs) => {
    const score = (inputs.creatinine > 1.2 ? 30 : 5) + (inputs.egfr < 60 ? 35 : 5) + (inputs.proteinuria ? 20 : 0) + (inputs.diabetes ? 10 : 0);
    const risk = score > 60 ? 'high' : score > 30 ? 'medium' : 'low';
    return { risk, score: Math.min(score, 95), probability: (Math.min(score, 95) / 100).toFixed(2), factors: ['Creatinine', 'eGFR', 'Proteinuria', 'Diabetes'] };
  },
  liver: (inputs) => {
    const score = (inputs.alt > 56 ? 25 : 5) + (inputs.ast > 40 ? 25 : 5) + (inputs.bilirubin > 1.2 ? 20 : 5) + (inputs.alcohol ? 25 : 0);
    const risk = score > 60 ? 'high' : score > 30 ? 'medium' : 'low';
    return { risk, score: Math.min(score, 95), probability: (Math.min(score, 95) / 100).toFixed(2), factors: ['ALT', 'AST', 'Bilirubin', 'Alcohol use'] };
  },
};

export const mockMedicines = [
  { id: 'm1', name: 'Metformin', generic: 'Metformin HCl', category: 'Antidiabetic', dosage: '500–2000 mg/day', frequency: 'Twice daily with meals', sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset'], interactions: ['Alcohol', 'Iodinated contrast agents'], price: '₹45/strip', available: true },
  { id: 'm2', name: 'Amlodipine', generic: 'Amlodipine Besylate', category: 'Antihypertensive', dosage: '5–10 mg/day', frequency: 'Once daily', sideEffects: ['Swelling', 'Headache', 'Flushing'], interactions: ['Cyclosporine', 'Grapefruit juice'], price: '₹38/strip', available: true },
  { id: 'm3', name: 'Atorvastatin', generic: 'Atorvastatin Calcium', category: 'Statin', dosage: '10–80 mg/day', frequency: 'Once daily at night', sideEffects: ['Muscle pain', 'Liver issues'], interactions: ['Erythromycin', 'Niacin'], price: '₹62/strip', available: true },
  { id: 'm4', name: 'Paracetamol', generic: 'Acetaminophen', category: 'Analgesic', dosage: '325–1000 mg', frequency: 'Every 4–6 hours', sideEffects: ['Rare at normal doses', 'Liver damage in overdose'], interactions: ['Warfarin', 'Alcohol'], price: '₹12/strip', available: true },
  { id: 'm5', name: 'Lisinopril', generic: 'Lisinopril', category: 'ACE Inhibitor', dosage: '10–40 mg/day', frequency: 'Once daily', sideEffects: ['Dry cough', 'Dizziness', 'Hyperkalemia'], interactions: ['NSAIDs', 'Potassium supplements'], price: '₹55/strip', available: true },
  { id: 'm6', name: 'Omeprazole', generic: 'Omeprazole', category: 'PPI', dosage: '20–40 mg/day', frequency: 'Once daily before meal', sideEffects: ['Headache', 'Constipation', 'Diarrhea'], interactions: ['Clopidogrel', 'Methotrexate'], price: '₹48/strip', available: true },
];

export const mockDoctors = [
  { id: 'd1', name: 'Dr. Priya Sharma', specialty: 'Cardiologist', experience: '15 years', rating: 4.9, patients: 2340, avatar: 'PS', status: 'online' },
  { id: 'd2', name: 'Dr. Rahul Gupta', specialty: 'Endocrinologist', experience: '12 years', rating: 4.8, patients: 1876, avatar: 'RG', status: 'online' },
  { id: 'd3', name: 'Dr. Meera Nair', specialty: 'Nephrologist', experience: '10 years', rating: 4.7, patients: 1250, avatar: 'MN', status: 'offline' },
  { id: 'd4', name: 'Dr. Arun Kumar', specialty: 'Hepatologist', experience: '18 years', rating: 4.9, patients: 3100, avatar: 'AK', status: 'online' },
];

export const mockReports = [
  { id: 'r1', name: 'Complete Blood Count', date: '2026-06-10', type: 'blood', status: 'analyzed', abnormal: ['WBC', 'Hemoglobin'] },
  { id: 'r2', name: 'Lipid Profile', date: '2026-06-05', type: 'blood', status: 'analyzed', abnormal: ['LDL'] },
  { id: 'r3', name: 'HbA1c Report', date: '2026-05-28', type: 'blood', status: 'analyzed', abnormal: ['HbA1c'] },
  { id: 'r4', name: 'Chest X-Ray', date: '2026-05-15', type: 'xray', status: 'analyzed', abnormal: [] },
  { id: 'r5', name: 'Kidney Function Test', date: '2026-05-01', type: 'blood', status: 'analyzed', abnormal: ['Creatinine'] },
];

export const mockHealthScore = {
  overall: 72,
  categories: {
    cardiovascular: 65,
    metabolic: 68,
    immunity: 80,
    mental: 85,
    lifestyle: 70,
  },
};

export const mockNearbyHospitals = [
  { name: 'Apollo Hospital', distance: '1.2 km', phone: '011-7179-1090', emergency: true },
  { name: 'AIIMS Delhi', distance: '3.5 km', phone: '011-2659-3000', emergency: true },
  { name: 'Max Super Speciality', distance: '2.1 km', phone: '011-2651-5050', emergency: true },
  { name: 'Fortis Healthcare', distance: '4.8 km', phone: '011-4277-6222', emergency: true },
];

export const adminStats = {
  totalUsers: 12847,
  activeToday: 892,
  totalConsultations: 48329,
  diseaseBreakdown: [
    { name: 'Diabetes', count: 3420, color: '#3b82f6' },
    { name: 'Hypertension', count: 2910, color: '#06b6d4' },
    { name: 'Heart Disease', count: 1870, color: '#ef4444' },
    { name: 'Kidney Disease', count: 980, color: '#8b5cf6' },
    { name: 'Liver Disease', count: 760, color: '#f59e0b' },
    { name: 'Others', count: 2907, color: '#10b981' },
  ],
  aiUsage: [
    { module: 'Symptom Checker', uses: 18420 },
    { module: 'Chatbot', uses: 34210 },
    { module: 'Disease Prediction', uses: 9870 },
    { module: 'Report Analyzer', uses: 5640 },
    { module: 'Medicine Search', uses: 12300 },
  ],
  monthlyUsers: [4200, 5100, 6300, 7800, 8400, 9200, 10100, 11200, 11800, 12200, 12500, 12847],
};
