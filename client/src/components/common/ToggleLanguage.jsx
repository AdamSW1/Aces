import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function ToggleLanguage() {
  const { i18n } = useTranslation();
  const storedLanguage = localStorage.getItem('language') || 'en';

  useEffect(() => {
    i18n.changeLanguage(storedLanguage); 
    localStorage.setItem('language', storedLanguage); 
  }, [i18n, storedLanguage]);
}