import { useState, useEffect } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  Typography,
  Box,
  OutlinedInput,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import themeUtil from "../utils/theme_utils.mjs";
import { useTranslation } from "react-i18next";

/**
 * SettingTab component that allows users to update their app settings: 
 * theme, language, and contrast options
 *
 * @returns {React.JSX.Element} The SettingTab component
 */
export default function SettingTab() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [contrast, setContrast] = useState("Light");

  const storedTheme = localStorage.getItem("theme") || "dark";
  const [themeMode, setThemeMode] = useState(storedTheme);

  const storedLanguage = localStorage.getItem("language") || "en";
  const [language, setLanguage] = useState(storedLanguage);

  useEffect(() => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  }, [language, i18n]);

  useEffect(() => {
    themeUtil(themeMode);
    localStorage.setItem("theme", themeMode);
    window.dispatchEvent(new Event("themeChange"));
  }, [themeMode]);

  /**
   * Handles the change of the theme state
   * @param {String} themeMode - The new theme
   */
  const toggleTheme = (themeMode) => {
    setThemeMode(themeMode);
  };

  /**
   * Handles the change of the language state
   * @param {String} language - The new language
   */
  const toggleLanguage = (language) => {
    setLanguage(language);
  };

  const [textColor, setTextColor] = useState("white");
  const [inverseTextColor, setInverseTextColor] = useState("black");
  const [bgColor, setBgColor] = useState("#333");

  useEffect(() => {
  /**
   * Updates the text color, inverse text color, and background color based on 
   * the current CSS custom properties from the document's root style
   * This function retrieves the values of `--text-colour`, `--inverse-text-colour`, 
   * and `--333`, and updates the component's state with these values
   */
    const updateColor = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const textColor = rootStyle.getPropertyValue("--text-colour").trim();
      const invertTextColor = rootStyle
        .getPropertyValue("--inverse-text-colour")
        .trim();
      const bgColor = rootStyle.getPropertyValue("--333").trim();
      setTextColor(textColor);
      setInverseTextColor(invertTextColor);
      setBgColor(bgColor);
    };
    window.addEventListener("themeChange", updateColor);
    updateColor();
    return () => {
      window.removeEventListener("themeChange", updateColor);
    };
  }, []);

  return (
    <Box
      sx={{
        padding: isMobile ? "1rem" : "2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
        height: "100%",
        backgroundColor: inverseTextColor,
        borderRadius: "8px",
      }}
    >
      <Typography 
        variant={isMobile ? "h5" : "h4"} 
        gutterBottom 
        color={textColor}
        sx={{ mb: isMobile ? 2 : 3 }}
      >
        {t("settings.title")}
      </Typography>

      {/* Language Selection */}
      <Typography
        variant={isMobile ? "subtitle1" : "h6"}
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color={textColor}
      >
        {t("settings.language")}
      </Typography>
      <FormControl
        fullWidth
        sx={{
          marginBottom: isMobile ? "1.5rem" : "1rem",
          alignSelf: "flex-start",
          maxWidth: isMobile ? "100%" : "400px",
        }}
      >
        <Select
          onChange={(e) => toggleLanguage(e.target.value)}
          value={language}
          label="Language"
          sx={{
            color: textColor,
            backgroundColor: bgColor,
            fontSize: isMobile ? "0.8rem" : "0.875rem",
          }}
          input={
            <OutlinedInput
              sx={{
                color: textColor,
                backgroundColor: bgColor,
                fontSize: isMobile ? "0.8rem" : "0.875rem",
                height: isMobile ? "45px" : "40px", // Slightly taller on mobile for easier tapping
              }}
            />
          }
        >
          <MenuItem value="en" sx={{ color: "black" }}>
            {t("languages.en")}
          </MenuItem>
          <MenuItem value="fr" sx={{ color: "black" }}>
            {t("languages.fr")}
          </MenuItem>
        </Select>
      </FormControl>

      {/* Contrast Selection */}
      <Typography
        variant={isMobile ? "subtitle1" : "h6"}
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color={textColor}
      >
        {t("settings.contrast")}
      </Typography>
      <FormControl
        fullWidth
        sx={{
          alignSelf: "flex-start",
          maxWidth: isMobile ? "100%" : "400px",
          marginBottom: isMobile ? "1.5rem" : "1rem",
        }}
      >
        <Select
          value={contrast}
          onChange={(e) => setContrast(e.target.value)}
          label="Contrast"
          sx={{
            color: textColor,
            backgroundColor: bgColor,
            fontSize: isMobile ? "0.8rem" : "0.875rem",
          }}
          input={
            <OutlinedInput
              sx={{
                color: textColor,
                backgroundColor: bgColor,
                fontSize: isMobile ? "0.8rem" : "0.875rem",
                height: isMobile ? "45px" : "40px",
              }}
            />
          }
        >
          <MenuItem value="Light" sx={{ color: "black" }}>
            {t("contrastOptions.default")}
          </MenuItem>
          <MenuItem value="Dark" sx={{ color: "black" }}>
            {t("contrastOptions.high")}
          </MenuItem>
          <MenuItem value="Low" sx={{ color: "black" }}>
            {t("contrastOptions.low")}
          </MenuItem>
        </Select>
      </FormControl>

      {/* Theme Selection */}
      <Typography
        variant={isMobile ? "subtitle1" : "h6"}
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color={textColor}
      >
        {t("settings.theme")}
      </Typography>
      <FormControl
        fullWidth
        sx={{
          alignSelf: "flex-start",
          maxWidth: isMobile ? "100%" : "400px",
          marginBottom: "0.5rem",
        }}
      >
        <Select
          value={themeMode}
          onChange={(e) => toggleTheme(e.target.value)}
          label={t("settings.theme")}
          sx={{
            color: textColor,
            backgroundColor: bgColor,
            fontSize: isMobile ? "0.8rem" : "0.875rem",
          }}
          input={
            <OutlinedInput
              sx={{
                color: textColor,
                backgroundColor: bgColor,
                fontSize: isMobile ? "0.8rem" : "0.875rem",
                height: isMobile ? "45px" : "40px",
              }}
            />
          }
        >
          <MenuItem value="light" sx={{ color: "black" }}>
            {t("themeOptions.light")}
          </MenuItem>
          <MenuItem value="dark" sx={{ color: "black" }}>
            {t("themeOptions.dark")}
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}