import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import PatientProfile from './pages/profile/PatientProfile';
import SymptomChecker from './pages/symptoms/SymptomChecker';
import MedChat from './pages/chatbot/MedChat';
import DiseasePrediction from './pages/prediction/DiseasePrediction';
import ReportAnalyzer from './pages/reports/ReportAnalyzer';
import MedicineSearch from './pages/medicine/MedicineSearch';
import HealthAnalytics from './pages/analytics/HealthAnalytics';
import VoiceAssistant from './pages/voice/VoiceAssistant';
import Emergency from './pages/emergency/Emergency';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import Home from './pages/home/Home';
import MedicineAI from './pages/medicine/MedicineAI';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute allowedRoles={['patient']}><Layout><PatientProfile /></Layout></ProtectedRoute>} />
          <Route path="/symptom-checker" element={<ProtectedRoute allowedRoles={['patient']}><Layout><SymptomChecker /></Layout></ProtectedRoute>} />
          <Route path="/chatbot" element={<ProtectedRoute allowedRoles={['patient', 'doctor']}><Layout><MedChat /></Layout></ProtectedRoute>} />
          <Route path="/disease-prediction" element={<ProtectedRoute><Layout><DiseasePrediction /></Layout></ProtectedRoute>} />
          <Route path="/report-analyzer" element={<ProtectedRoute><Layout><ReportAnalyzer /></Layout></ProtectedRoute>} />
          <Route path="/medicines" element={<ProtectedRoute><Layout><MedicineSearch /></Layout></ProtectedRoute>} />
          <Route path="/medicine-ai" element={<ProtectedRoute><Layout><MedicineAI /></Layout></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><Layout><HealthAnalytics /></Layout></ProtectedRoute>} />
          <Route path="/voice-assistant" element={<ProtectedRoute><Layout><VoiceAssistant /></Layout></ProtectedRoute>} />
          <Route path="/emergency" element={<ProtectedRoute><Layout><Emergency /></Layout></ProtectedRoute>} />
          
          {/* Role-specific dashboards */}
          <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']}><Layout><DoctorDashboard /></Layout></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><Layout><AdminDashboard /></Layout></ProtectedRoute>} />
          
          <Route path="/settings" element={<ProtectedRoute><Layout><PatientProfile /></Layout></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
