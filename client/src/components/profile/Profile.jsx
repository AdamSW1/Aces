// Settings page
//profile page
//Leader board game stats page
//contains a dropdown for the user to select the language
//contains a dropdown for the user to select the theme
//contains a dropdown for user to change contrast
import {
  Box,
  Tabs,
  Tab,
} from "@mui/material";
import ProfileTab from "./ProfileTab";
import SettingTab from "./SettingTab";
import StatsTab from "./StatsTab";
import AdminPage from '../adminUI/AdminPage.jsx';
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import BackButton from "../common/BackButton.jsx";
export default function Profile() {
  const { role } = useAuth();
  const [highlightColor, setHighlightColor] = useState("yellow");
  const [selectedTab, setSelectedTab] = useState(0);
  useEffect(() => {
    const updateColor = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const themeColor = rootStyle.getPropertyValue("--highlight-colour-text").trim();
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

        <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
          <Box sx={{ zIndex: 10, position: "absolute", left: "10%", transform: "translateX(-50%)" }}>
            <BackButton route="/" />
          </Box>
          <Box sx={{ borderBottom: 1, mb: 2, flexGrow: 1 }}>
            <Tabs
              value={selectedTab}
              onChange={handleTabChange}
              centered
              sx={{ color: highlightColor }}
            >
              <Tab label="Profile" sx={{ fontSize: "2rem", color: highlightColor }} />
              <Tab label="Settings" sx={{ fontSize: "2rem", color: highlightColor }} />
              <Tab label="Stats" sx={{ fontSize: "2rem", color: highlightColor }} />
              {(role === "admin" || role === "owner") && (
                <Tab label="Admin" sx={{ fontSize: "2rem", color: highlightColor }} />
              )}
            </Tabs>
          </Box>
        </Box>

        {selectedTab === 0 && <ProfileTab />}
        {selectedTab === 1 && <div><SettingTab /></div>}
        {selectedTab === 2 && <div><StatsTab /></div>}
        {selectedTab === 3 && <div><AdminPage /></div>}
      </Box>
    </>
  );
}
