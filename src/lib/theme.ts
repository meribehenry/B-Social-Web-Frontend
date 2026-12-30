import { useEffect, useState } from 'react';
 
export type Theme = 'light' | 'dark' | 'system';

const KEY = 'bsocial-theme';
 
export const getStoredTheme = (): Theme => {
  const v = localStorage.getItem(KEY);
  return v === 'light' || v === 'dark' ? v : 'system';
}
 
export const applyTheme = (theme: Theme) => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const dark = theme === 'dark' || (theme === 'system' && prefersDark);

  document.documentElement.classList.toggle('dark', dark);

  if (theme === 'system') localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, theme);
}
 
export const useTheme = () =>  {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);
  
    const [prefersDark, setPreferDark]= useState(window.matchMedia('(prefers-color-scheme: dark)').matches);

  useEffect(()=> {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (event: MediaQueryListEvent) => {
        if (theme === "system") {
            applyTheme("system");
            setPreferDark(event.matches)
        }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
        mediaQuery.removeEventListener("change", handleChange);
    };

  }, [theme])
  
  const isDark = theme === 'dark' || (theme === 'system' && prefersDark);

  const setTheme = (t: Theme) => {
    applyTheme(t);
    setThemeState(t);

  };
  return { theme, isDark, setTheme };
}
