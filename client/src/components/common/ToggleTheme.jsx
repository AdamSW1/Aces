import { useEffect, useState } from "react";

export default function ToggleTheme() {
  // Get initial theme from localStorage (default to dark mode)
  const storedTheme = localStorage.getItem('theme') || 'dark';
  const [theme, setTheme] = useState(storedTheme);

  useEffect(() => {
    const root = document.documentElement;

    if (theme === 'light') {
      root.style.setProperty('--bg-colour-standard', 'var(--light-bg-colour-standard)');
      root.style.setProperty('--bg-colour-with-gradient', 'var(--light-bg-colour-with-gradient)');
      root.style.setProperty('--bg-colour-login', 'var(--light-bg-colour-login)');
      root.style.setProperty('--hover-colour-login', 'var(--light-hover-colour-login');
      root.style.setProperty('--highlight-colour-text', 'var(--light-highlight-colour-text)');
      root.style.setProperty('--text-shadow-color', 'var(--light-text-shadow-colour)');
      root.style.setProperty('--box-shadow-color', 'var(--light-box-shadow-colour)');
      root.style.setProperty('--highlighted-section-colour', 'var(--light-highlighted-section-colour)');
      root.style.setProperty('--chat-border', 'var(--light-chat-border)');
      root.style.setProperty('--222', 'var(--light-222)');
      root.style.setProperty('--333', 'var(--light-333)');
    } else {
      root.style.setProperty('--bg-colour-standard', 'var(--dark-bg-colour-standard)');
      root.style.setProperty('--bg-colour-login', 'var(--dark-bg-colour-login)');
      root.style.setProperty('--hover-colour-login', 'var(--dark-hover-colour-login');
      root.style.setProperty('--bg-colour-with-gradient', 'var(--dark-bg-colour-with-gradient)');
      root.style.setProperty('--highlight-colour-text', 'var(--dark-highlight-colour-text)');
      root.style.setProperty('--text-shadow-colour', 'var(--dark-text-shadow-colour)');
      root.style.setProperty('--box-shadow-colour', 'var(--dark-box-shadow-colour)');
      root.style.setProperty('--highlighted-section-colour', 'var(--dark-highlighted-section-colour)');
      root.style.setProperty('--chat-border', 'var(--dark-chat-border)');
      root.style.setProperty('--222', 'var(--dark-222)');
      root.style.setProperty('--333', 'var(--dark-333)');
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
}
