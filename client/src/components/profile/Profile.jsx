import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Box, Tabs, Tab, useMediaQuery, useTheme } from "@mui/material";
import ProfileTab from "./ProfileTab";
import SettingTab from "./SettingTab";
import StatsTab from "./StatsTab";
import AdminPage from "../adminUI/AdminPage.jsx";
import { useAuth } from "../../hooks/useAuth";
import BackButton from "../common/BackButton.jsx";

/**
 * Profile component displays the user profile page with tabs for Profile, Settings, Stats, 
 * and Admin (if the user is an admin). Responsive design for mobile and desktop.
 * 
 * @returns {React.JSX.Element} the Profile page
 */
export default function Profile() {
  const { t } = useTranslation();
  const { role } = useAuth();
  const [highlightColor, setHighlightColor] = useState("yellow");
  const [selectedTab, setSelectedTab] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    /**
     * Updates the highlight color by reading the value of {--highlight-colour-text}
     * Updates the colour of the sight to light or dark mode
     */
    const updateColor = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const themeColor = rootStyle
        .getPropertyValue("--highlight-colour-text")
        .trim();
      setHighlightColor(themeColor);
    };
    window.addEventListener("themeChange", updateColor);
    updateColor();
    return () => {
      window.removeEventListener("themeChange", updateColor);
    };
  }, []);

  /**
   * Handles the change of tabs and updates the selected tab state
   * @param {Number} newValue - The index of the newly selected tab
   */
  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <Box sx={{ 
      flex: 1, 
      width: "100%", 
      height: isMobile ? "100vh" : "90vh",
      padding: isMobile ? "0.5rem" : "1rem"
    }}>
      <Box sx={{ 
        display: "flex", 
        flexDirection: "column", 
        alignItems: isMobile ? "flex-start" : "center",
        position: "relative"
      }}>
        <Box sx={{ 
          position: isMobile ? "relative" : "absolute", 
          left: isMobile ? 0 : 16, 
          zIndex: 10,
          marginBottom: isMobile ? 2 : 0
        }}>
          <BackButton route="/" />
        </Box>
        <Box sx={{ 
          borderBottom: 1, 
          mb: 2, 
          width: "100%", 
          overflowX: "auto",
          "&::-webkit-scrollbar": {
            display: "none",
          },
          scrollbarWidth: "none"
        }}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            centered={!isMobile}
            variant={isMobile ? "scrollable" : "standard"}
            scrollButtons={isMobile ? "auto" : false}
            allowScrollButtonsMobile
            sx={{ 
              "& .Mui-selected": { color: highlightColor },
              minHeight: isMobile ? "48px" : "64px"
            }}
          >
            <Tab 
              label={t("profile.profileTab")} 
              sx={{ 
                fontSize: isMobile ? "0.875rem" : "1.25rem", 
                color: highlightColor,
                padding: isMobile ? "0.5rem" : "1rem",
                minWidth: isMobile ? "auto" : "120px"
              }} 
            />
            <Tab 
              label={t("profile.settingsTab")} 
              sx={{ 
                fontSize: isMobile ? "0.875rem" : "1.25rem", 
                color: highlightColor,
                padding: isMobile ? "0.5rem" : "1rem",
                minWidth: isMobile ? "auto" : "120px"
              }} 
            />
            <Tab 
              label={t("profile.statsTab")} 
              sx={{ 
                fontSize: isMobile ? "0.875rem" : "1.25rem", 
                color: highlightColor,
                padding: isMobile ? "0.5rem" : "1rem",
                minWidth: isMobile ? "auto" : "120px"
              }} 
            />
            {(role === "admin" || role === "owner") && (
              <Tab 
                label={t("profile.adminTab")} 
                sx={{ 
                  fontSize: isMobile ? "0.875rem" : "1.25rem", 
                  color: highlightColor,
                  padding: isMobile ? "0.5rem" : "1rem",
                  minWidth: isMobile ? "auto" : "120px"
                }} 
              />
            )}
          </Tabs>
        </Box>
      </Box>

      <Box sx={{ 
        height: isMobile ? "calc(100vh - 120px)" : "auto",
        overflow: "auto"
      }}>
        {selectedTab === 0 && <ProfileTab />}
        {selectedTab === 1 && <SettingTab />}
        {selectedTab === 2 && <StatsTab />}
        {selectedTab === 3 && <AdminPage />}
      </Box>
    </Box>
  );
}