import { useState } from "react";
import { FormControl, InputLabel, Select, MenuItem, Typography, Box, OutlinedInput } from "@mui/material";

export default function SettingTab() {
  const [language, setLanguage] = useState("English");
  const [contrast, setContrast] = useState("Light");

  return (
    <Box sx={{ padding: "2rem", display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%" }}>
      <Typography variant="h4" gutterBottom>⚙️ Settings ⚙️</Typography>
      
      {/* Language Selection */}
      <Typography variant="h6" sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}>Language</Typography>
      <FormControl fullWidth sx={{ marginBottom: "1rem", alignSelf: "flex-start" }}>
        <InputLabel>Language</InputLabel>
        <Select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          label="Language"
          input={<OutlinedInput label="Language" sx={{ borderColor: "white", '&:hover fieldset': { borderColor: 'white' }, '&.Mui-focused fieldset': { borderColor: 'white' } }} />}
        >
          <MenuItem value="English">English</MenuItem>
          <MenuItem value="French">French</MenuItem>
        </Select>
      </FormControl>

      {/* Contrast Selection */}
      <Typography variant="h6" sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}>Contrast</Typography>
      <FormControl fullWidth sx={{ alignSelf: "flex-start" }}>
        <InputLabel>Contrast</InputLabel>
        <Select
          value={contrast}
          onChange={(e) => setContrast(e.target.value)}
          label="Contrast"
          input={<OutlinedInput label="Contrast" sx={{ borderColor: "white", '&:hover fieldset': { borderColor: 'white' }, '&.Mui-focused fieldset': { borderColor: 'white' } }} />}
        >
          <MenuItem value="Light">Light</MenuItem>
          <MenuItem value="Dark">Dark</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
