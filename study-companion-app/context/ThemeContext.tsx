import React, { createContext, useState, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';

const lightColors = {
  background: '#F0F4F8',
  text: '#333',
  primary: '#007AFF',
  card: '#FFFFFF',
  border: '#E0E0E0',
  tint: '#007AFF',
};

const darkColors = {
  background: '#121212',
  text: '#FFFFFF',
  primary: '#0A84FF',
  card: '#1E1E1E',
  border: '#272727',
  tint: '#0A84FF',
};

const ThemeContext = createContext({
  isDark: false,
  colors: lightColors,
  setScheme: (scheme) => {},
});

export const ThemeProvider = ({ children }) => {
  const colorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(colorScheme === 'dark');

  const setScheme = (scheme) => {
    setIsDark(scheme === 'dark');
  };

  const theme = useMemo(
    () => ({
      isDark,
      colors: isDark ? darkColors : lightColors,
      setScheme,
    }),
    [isDark]
  );

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
