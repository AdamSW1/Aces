import { useEffect, useState } from "react";
import moonIcon from "../../assets/moon.png";
import sunIcon from '../../assets/sun.png';
import '../../styles/toggleTheme.css';
export default function ToggleTheme() {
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
      root.style.setProperty('--text-shadow-colour', 'var(--light-text-shadow-colour)');
      root.style.setProperty('--box-shadow-colour', 'var(--light-box-shadow-colour)');
      root.style.setProperty('--highlighted-section-colour', 'var(--light-highlighted-section-colour)');
      root.style.setProperty('--chat-border', 'var(--light-chat-border)');
      root.style.setProperty('--222', 'var(--light-222)');
      root.style.setProperty('--333', 'var(--light-333)');
      root.style.setProperty('--text-colour', 'var(--light-text-colour)');
      root.style.setProperty('--roulette-background', 'var(--light-roulette-background)');
      root.style.setProperty('--roulette-num', 'var(--light-roulette-num)');
      root.style.setProperty('--normal-text-colour', 'var(--light-normal-text-colour)');
      root.style.setProperty('--slots-borders', 'var(--light-slots-border');
      root.style.setProperty('--inverse-text-colour', 'var(--light-inverse-text-colour');
      root.style.setProperty('--roulette-colour-1', 'var(--light-roulette-colour-1');
      root.style.setProperty('--roulette-colour-2', 'var(--light-roulette-colour-2');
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
      root.style.setProperty('--roulette-background', 'var(--dark-roulette-background)');
      root.style.setProperty('--text-colour', 'var(--dark-text-colour)');
      root.style.setProperty('--roulette-num', 'var(--dark-roulette-num)');
      root.style.setProperty('--normal-text-colour', 'var(--dark-normal-text-colour)');
      root.style.setProperty('--slots-borders', 'var(--dark-slots-border');
      root.style.setProperty('--inverse-text-colour', 'var(--dark-inverse-text-colour');
      root.style.setProperty('--roulette-colour-1', 'var(--dark-roulette-colour-1');
      root.style.setProperty('--roulette-colour-2', 'var(--dark-roulette-colour-2');
    }

    localStorage.setItem('theme', theme);
    window.dispatchEvent(new Event("themeChange"));
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <img src={theme === 'light' ? moonIcon : sunIcon} alt={theme === 'light' ? "moon" : "sun"} className="modeIcon" onClick={toggleTheme}/>
  );
}
