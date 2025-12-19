import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'auto');
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;

        const applyTheme = (mode) => {
            if (mode === 'dark') {
                root.classList.add('dark');
                setIsDark(true);
            } else if (mode === 'light') {
                root.classList.remove('dark');
                setIsDark(false);
            } else {
                // Auto mode: check time (dark from 7 PM to 7 AM)
                const hour = new Date().getHours();
                const shouldBeDark = hour >= 19 || hour < 7;
                if (shouldBeDark) {
                    root.classList.add('dark');
                    setIsDark(true);
                } else {
                    root.classList.remove('dark');
                    setIsDark(false);
                }
            }
        };

        applyTheme(theme);

        // If auto, setup interval to check every minute
        let interval;
        if (theme === 'auto') {
            interval = setInterval(() => applyTheme('auto'), 60000);
        }

        return () => clearInterval(interval);
    }, [theme]);

    const toggleTheme = (newTheme) => {
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
