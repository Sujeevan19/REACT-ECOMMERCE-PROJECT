import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : false;
  });

  const applyTheme = (dark) => {
    const root = document.documentElement;
    
    if (dark) {
      root.style.setProperty('--bg-primary', '#1a1a1a');
      root.style.setProperty('--bg-secondary', '#2d2d2d');
      root.style.setProperty('--bg-tertiary', '#404040');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#d1d5db');
      root.style.setProperty('--text-muted', '#9ca3af');
      root.style.setProperty('--border-color', '#4b5563');
      root.style.setProperty('--shadow-sm', '0 0.125rem 0.25rem rgba(0, 0, 0, 0.3)');
      root.style.setProperty('--shadow-md', '0 0.5rem 1rem rgba(0, 0, 0, 0.4)');
      root.style.setProperty('--shadow-lg', '0 1rem 3rem rgba(0, 0, 0, 0.5)');
    } else {
      root.style.setProperty('--bg-primary', '#ffffff');
      root.style.setProperty('--bg-secondary', '#f8f9fa');
      root.style.setProperty('--bg-tertiary', '#e9ecef');
      root.style.setProperty('--text-primary', '#212529');
      root.style.setProperty('--text-secondary', '#6c757d');
      root.style.setProperty('--text-muted', '#adb5bd');
      root.style.setProperty('--border-color', '#dee2e6');
      root.style.setProperty('--shadow-sm', '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)');
      root.style.setProperty('--shadow-md', '0 0.5rem 1rem rgba(0, 0, 0, 0.15)');
      root.style.setProperty('--shadow-lg', '0 1rem 3rem rgba(0, 0, 0, 0.175)');
    }
    
    // Also set data-theme attribute for CSS selectors
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    
    // Apply to body as well
    document.body.style.backgroundColor = dark ? '#1a1a1a' : '#ffffff';
    document.body.style.color = dark ? '#ffffff' : '#212529';
  };

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    applyTheme(isDarkMode);
  }, [isDarkMode]);

  // Apply theme on initial load
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const initialDark = savedTheme ? savedTheme === 'dark' : isDarkMode;
    applyTheme(initialDark);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
