import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Box, Tabs, Tab } from "@mui/material";
import ProfileTab from "./ProfileTab";
import SettingTab from "./SettingTab";
import StatsTab from "./StatsTab";
import AdminPage from "../adminUI/AdminPage.jsx";
import { useAuth } from "../../hooks/useAuth";
import BackButton from "../common/BackButton.jsx";

export default function Profile() {
  const { t, i18n } = useTranslation();
  const { role } = useAuth();
  const [highlightColor, setHighlightColor] = useState("yellow");
  const [selectedTab, setSelectedTab] = useState(0);

  useEffect(() => {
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

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <>
      <Box sx={{ flex: "1", width: "100%", height: "90vh" }}>
        <Box
          sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}
        >
          <Box
            sx={{
              zIndex: 10,
              position: "absolute",
              left: "10%",
              transform: "translateX(-50%)",
            }}
          >
            <BackButton route="/" />
          </Box>
          <Box sx={{ borderBottom: 1, mb: 2, flexGrow: 1 }}>
            <Tabs
              value={selectedTab}
              onChange={handleTabChange}
              centered
              sx={{ color: highlightColor }}
            >
              {/* Translated Tab Labels */}
              <Tab
                label={t("profile.profileTab")}
                sx={{ fontSize: "2rem", color: highlightColor }}
              />
              <Tab
                label={t("profile.settingsTab")}
                sx={{ fontSize: "2rem", color: highlightColor }}
              />
              <Tab
                label={t("profile.statsTab")}
                sx={{ fontSize: "2rem", color: highlightColor }}
              />
              {(role === "admin" || role === "owner") && (
                <Tab
                  label={t("profile.adminTab")}
                  sx={{ fontSize: "2rem", color: highlightColor }}
                />
              )}
            </Tabs>
          </Box>
        </Box>

        {/* Display selected content */}
        {selectedTab === 0 && <ProfileTab />}
        {selectedTab === 1 && <SettingTab />}
        {selectedTab === 2 && <StatsTab />}
        {selectedTab === 3 && <AdminPage />}
      </Box>
    </>
  );
}
