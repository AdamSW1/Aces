import { useEffect, useState } from "react";

export default function ToggleTheme(){
  const storedTheme = localStorage.getItem('theme') || 'light';
  const [theme, setTheme] = useState(storedTheme);

  useEffect(() => {
    const root = document.documentElement;

    if (theme === 'light') {
      root.style.setProperty('--bg-color', 'var(--light-bg)');
      root.style.setProperty('--accent-color', 'var(--light-accent)');
      root.style.setProperty('--highlight-color', 'var(--light-highlight)');
      root.style.setProperty('--button-color', 'var(--light-button)');
      root.style.setProperty('--text-color', 'var(--light-text)');
    } else {
      root.style.setProperty('--bg-color', 'var(--dark-bg)');
      root.style.setProperty('--accent-color', 'var(--dark-accent)');
      root.style.setProperty('--highlight-color', 'var(--dark-highlight)');
      root.style.setProperty('--button-color', 'var(--dark-button)');
      root.style.setProperty('--text-color', 'var(--dark-text)');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <button onClick={toggleTheme}>
      Toggle to {theme === 'light' ? 'Dark' : 'Light'} Mode
    </button>
  );
};