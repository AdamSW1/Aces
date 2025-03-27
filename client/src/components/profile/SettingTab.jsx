import { useState, useEffect } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  Typography,
  Box,
  OutlinedInput,
  Button,
} from "@mui/material";
import themeUtil from "../utils/theme_utils.mjs";
import { addBalance } from "../utils/betting_utils.mjs";
import { useAuth } from "../../hooks/useAuth";
import { useTranslation } from "react-i18next";

export default function SettingTab() {
  const { email, balance, refreshSession } = useAuth();
  const { t, i18n } = useTranslation();

  const [contrast, setContrast] = useState("Light");

  const storedTheme = localStorage.getItem("theme") || "dark";
  const [theme, setTheme] = useState(storedTheme);

  const storedLanguage = localStorage.getItem("language") || "en";
  const [language, setLanguage] = useState(storedLanguage);

  
  useEffect(() => {
    i18n.changeLanguage(language);  
    localStorage.setItem("language", language); 
  }, [language, i18n]);

  useEffect(() => {
    themeUtil(theme);
    localStorage.setItem("theme", theme);
    window.dispatchEvent(new Event("themeChange"));
  }, [theme]);

  const toggleTheme = (theme) => {
    setTheme(theme);
  };

  const toggleLanguage = (language) =>{
    setLanguage(language);
  };

  const [textColor, setTextColor] = useState("white");
  const [inverseTextColor, setInverseTextColor] = useState("black");
  const [bgColor, setBgColor] = useState("#333");

  useEffect(() => {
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
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
        height: "100%",
        backgroundColor: inverseTextColor,
        borderRadius: "8px",
      }}
    >
      <Typography variant="h4" gutterBottom color={textColor}>
        {t("settings.title")}
      </Typography>

      {/* Language Selection */}
      <Typography
        variant="h6"
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color={textColor}
      >
        {t("settings.language")}
      </Typography>
      <FormControl
        fullWidth
        sx={{
          marginBottom: "1rem",
          alignSelf: "flex-start",
          maxWidth: "400px",
        }}
      >
        <Select
          onChange={(e) => toggleLanguage(e.target.value)} 
          value={language}  
          label="Language"
          sx={{
            color: textColor,
            backgroundColor: bgColor,
          }}
          input={
            <OutlinedInput
              sx={{
                color: textColor,
                backgroundColor: bgColor,
                fontSize: "0.875rem",
                height: "40px",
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
        variant="h6"
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color={textColor}
      >
        {t("settings.contrast")}
      </Typography>
      <FormControl
        fullWidth
        sx={{
          alignSelf: "flex-start",
          maxWidth: "400px",
        }}
      >
        <Select
          value={contrast}
          onChange={(e) => setContrast(e.target.value)}
          label="Contrast"
          sx={{
            color: textColor,
            backgroundColor: bgColor,
          }}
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
        variant="h6"
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color={textColor}
      >
        {t("settings.theme")}
      </Typography>
      <FormControl
        fullWidth
        sx={{
          alignSelf: "flex-start",
          maxWidth: "400px",
          marginBottom: "0.5rem",
        }}
      >
        <Select
          value={theme}
          onChange={(e) => toggleTheme(e.target.value)}
          label={t("settings.theme")}
          sx={{
            color: textColor,
            backgroundColor: bgColor,
          }}
        >
          <MenuItem value="light" sx={{ color: "black" }}>
            {t("themeOptions.light")}
          </MenuItem>
          <MenuItem value="dark" sx={{ color: "black" }}>
            {t("themeOptions.dark")}
          </MenuItem>
        </Select>
      </FormControl>
      
      <Typography
        variant="h6"
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color={textColor}
      >
        {t("settings.addBalance")}
      </Typography>
      <Button
        onClick={() => {
          addBalance(email, balance, 1000, refreshSession);
        }}
        variant="outlined"
        fullWidth
        sx={{
          alignSelf: "flex-start",
          maxWidth: "400px",
          height: "50px",
          backgroundColor: bgColor,
          color: `${textColor}`,
        }}
      >
        {t("settings.addBalanceButton")}
      </Button>
    </Box>
  );
}