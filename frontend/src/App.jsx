import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import LandingPage from './pages/LandingPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import CreatePage from './pages/CreatePage.jsx';
import InvestigationPage from './pages/InvestigationPage.jsx';
import ResultPage from './pages/ResultPage.jsx';

function Protected({ children }) { const { user, loading } = useAuth(); const location = useLocation(); if (loading) return <div className="boot-screen"><div className="boot-mark">C</div><span>Opening the casebook…</span></div>; return user ? children : <Navigate to="/login" replace state={{ from: location }} />; }
export default function App() { return <Routes><Route path="/" element={<LandingPage />} /><Route path="/login" element={<AuthPage mode="login" />} /><Route path="/register" element={<AuthPage mode="register" />} /><Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} /><Route path="/create" element={<Protected><CreatePage /></Protected>} /><Route path="/case/:id" element={<Protected><InvestigationPage /></Protected>} /><Route path="/case/:id/result" element={<Protected><ResultPage /></Protected>} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>; }
