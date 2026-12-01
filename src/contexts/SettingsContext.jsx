import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSettings } from '../services/api';

const SettingsContext = createContext({});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    facebook: '',
    instagram: '',
    twitter: '',
    youtube: '',
    whatsapp: '8870379727',
    phone: '8870379727',
    email: 'sribalajipyroparkagencies@gmail.com',
    brandName: 'OUR BRANDS',
    hideSubmitButton: false,
    popupEnabled: true,
    popupTitle: '🎉 Diwali Bookings Open!',
    popupMessage: 'Sri Balaji Agencies welcomes you! Explore authentic Sivakasi crackers directly from licensed manufacturers at wholesale rates. Order online today for fast, secure delivery.',
    popupImage: '',
    popupButtonText: 'Explore Crackers',
    popupButtonLink: '/products'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const data = await getSettings();
        if (isMounted && data) {
          setSettings(prev => ({ ...prev, ...data }));
        }
      } catch (err) {
        console.error("Failed to load settings:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => { isMounted = false; };
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
