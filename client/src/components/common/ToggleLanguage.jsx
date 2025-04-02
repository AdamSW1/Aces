import { useEffect } from "react";
import { useTranslation } from "react-i18next";

/**
 * Component that automatically sets the language based on local storage
 */
export default function ToggleLanguage() {
  const { i18n } = useTranslation();
  const storedLanguage = localStorage.getItem('language') || 'en';

  useEffect(() => {
    i18n.changeLanguage(storedLanguage); 
    localStorage.setItem('language', storedLanguage); 
  }, [i18n, storedLanguage]);
}