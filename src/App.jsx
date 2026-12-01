import { useState } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';
import IntroAnimation from './components/layout/IntroAnimation';
import AnnouncementPopup from './components/layout/AnnouncementPopup';
import { FaWhatsapp } from 'react-icons/fa';
import { SettingsProvider, useSettings } from './contexts/SettingsContext';

function Layout() {
  const location = useLocation();
  const { settings } = useSettings();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen print:block print:h-auto print:bg-white">
      <div className="no-print">{!isAdmin && <Header />}</div>
      <main className="flex-grow print:block print:w-full print:m-0 print:p-0">
        <AppRoutes />
      </main>
      <div className="no-print">{!isAdmin && <Footer />}</div>
      
      {!isAdmin && <AnnouncementPopup />}
      
      {!isAdmin && settings?.whatsapp && (
        <a 
          href={`https://wa.me/91${settings.whatsapp}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 flex items-center justify-center animate-bounce no-print"
        >
          <FaWhatsapp className="w-8 h-8" />
        </a>
      )}
    </div>
  );
}

function App() {
  // Use sessionStorage so the intro plays only once per browser tab session
  const [showIntro, setShowIntro] = useState(() => {
    return !sessionStorage.getItem('hasSeenIntro');
  });

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('hasSeenIntro', 'true');
  };

  return (
    <SettingsProvider>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      
      <Router>
        <Layout />
      </Router>
    </SettingsProvider>
  );
}

export default App;
