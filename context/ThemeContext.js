import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appearance } from 'react-native';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const system = Appearance.getColorScheme();
  const [theme, setTheme] = useState(system || 'light');
  const isDark = theme === 'dark';

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setSystemTheme = (sysTheme) => {
    setTheme(sysTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setSystemTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
