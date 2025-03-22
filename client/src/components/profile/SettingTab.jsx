import { useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  Typography,
  Box,
  OutlinedInput,
} from "@mui/material";

export default function SettingTab() {
  const [language, setLanguage] = useState("English");
  const [contrast, setContrast] = useState("Light");
  const [theme, setTheme] = useState("Dark");
  return (
    <Box
      sx={{
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
        height: "100%",
        backgroundColor: "black",
        borderRadius: "8px",
      }}
    >
      <Typography variant="h4" gutterBottom color="white">
        ⚙️ Settings ⚙️
      </Typography>

      {/* Language Selection */}
      <Typography
        variant="h6"
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color="white"
      >
        Language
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
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          label="Language"
          sx={{
            color: "white",
            backgroundColor: "#333",
          }}
          input={
            <OutlinedInput
              sx={{
                color: "white",
                backgroundColor: "#333",
                fontSize: "0.875rem",
                height: "40px",
              }}
            />
          }
        >
          <MenuItem value="English" sx={{ color: "black" }}>
            English
          </MenuItem>
          <MenuItem value="French"  sx={{ color: "black" }}>
            French
          </MenuItem>
        </Select>
      </FormControl>

      {/* Contrast Selection */}
      <Typography
        variant="h6"
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color="white"
      >
        Contrast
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
            color: "white",
            backgroundColor: "#333",
          }}
        >
          <MenuItem value="Light" sx={{ color: "black" }}>
            Default
          </MenuItem>
          <MenuItem value="Dark" sx={{ color: "black" }}>
            High Contrast
          </MenuItem>
          <MenuItem value="Dark" sx={{ color: "black" }}>
            Low Contrast
          </MenuItem>
        </Select>
      </FormControl>
      {/* Theme Selection */}
      <Typography
        variant="h6"
        sx={{ marginBottom: "0.5rem", alignSelf: "flex-start" }}
        color="white"
      >
        Theme
      </Typography>
      <FormControl
        fullWidth
        sx={{
          alignSelf: "flex-start",
          maxWidth: "400px",
        }}
      >
        <Select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          label="Theme"
          sx={{
            color: "white",
            backgroundColor: "#333",
          }}
        >
          <MenuItem value="Light" sx={{ color: "black" }}>
            Light
          </MenuItem>
          <MenuItem value="Dark" sx={{ color: "black" }}>
            Dark
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
