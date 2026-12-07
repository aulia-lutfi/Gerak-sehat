import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ProgressProvider } from './hooks/useProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import MaterialDetailPage from './pages/MaterialDetailPage';
import QuizPage from './pages/QuizPage';
import ProgressPage from './pages/ProgressPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ProgressProvider>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/materi" element={<CatalogPage />} />
            <Route path="/materi/:categoryId/:materialId" element={<MaterialDetailPage />} />
            <Route path="/kuis/:categoryId" element={<QuizPage />} />
            <Route path="/progres" element={<ProgressPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ProgressProvider>
  );
}
