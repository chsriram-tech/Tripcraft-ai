import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { TripPlanner } from './pages/TripPlanner';
import { SavedTripsPage } from './pages/SavedTripsPage';

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('tripcraft_theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('tripcraft_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="min-h-screen transition-colors" style={{ background: darkMode ? '#0c1220' : '#f1f5f9' }}>
        <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((value) => !value)} />
        <main>
          <Routes>
            <Route path="/" element={<TripPlanner />} />
            <Route path="/plan" element={<TripPlanner />} />
            <Route path="/trip/:id" element={<TripPlanner />} />
            <Route path="/saved" element={<SavedTripsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 2600,
            style: {
              borderRadius: '12px',
              background: '#0a223d',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
            },
          }}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
