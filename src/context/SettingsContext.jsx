import { createContext, useState, useEffect } from 'react';
import { mockSettings } from '../data/mockData';

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(mockSettings);

  useEffect(() => {
    const savedSettings = localStorage.getItem('neuralAISettings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        // Merge with mockSettings to ensure all properties exist
        setSettings({ ...mockSettings, ...parsed });
      } catch (error) {
        console.warn('Failed to parse saved settings, using defaults');
        setSettings(mockSettings);
      }
    }
  }, []);

  const updateSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('neuralAISettings', JSON.stringify(newSettings));
  };

  const resetSettings = () => {
    setSettings(mockSettings);
    localStorage.removeItem('neuralAISettings');
  };

  return (
    <SettingsContext.Provider value={{
      settings,
      updateSettings,
      resetSettings
    }}>
      {children}
    </SettingsContext.Provider>
  );
};