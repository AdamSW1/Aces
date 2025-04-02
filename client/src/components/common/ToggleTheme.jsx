import { useEffect } from "react";
import themeUtil from "../utils/theme_utils.mjs";
import '../../styles/toggleTheme.css';

/**
 * Component that automatically sets  the theme based of local storage
 */
export default function ToggleTheme() {
  const storedTheme = localStorage.getItem('theme') || 'dark';

  useEffect(() => {
    themeUtil(storedTheme);
  }, [storedTheme]);
}
