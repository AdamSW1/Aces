// Settings page
//contains a dropdown for the user to select the language
//contains a dropdown for the user to select the theme
//contains a dropdown for user to change contrast

import { useState } from "react";
import "../styles/setting.css";
export default function Setting() {
  const [language, setLanguage] = useState("English");
  const [contrast, setContrast] = useState("Light");

  return (
    <div id="setting-container">
      <h1>⚙️ Settings ⚙️</h1>
      <h2>Language</h2>
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="English">English</option>
        <option value="French">French</option>
      </select>
      <h2>Contrast</h2>
      <select value={contrast} onChange={(e) => setContrast(e.target.value)}>
        <option value="Light">Light</option>
        <option value="Dark">Dark</option>
      </select>
    </div>
  );
}
