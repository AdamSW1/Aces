import { useEffect } from "react";
import themeUtil from "../utils/theme_utils.mjs";
import '../../styles/toggleTheme.css';
export default function ToggleTheme() {
  const storedTheme = localStorage.getItem('theme') || 'dark';

  useEffect(() => {
    themeUtil(storedTheme);
  }, [storedTheme]);
}
