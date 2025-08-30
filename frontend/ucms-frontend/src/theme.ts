import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0D47A1" }, 
    secondary: { main: "#7B1FA2" }
  },
  typography: {
  fontFamily:
    "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  h2: { fontFamily: "Georgia, serif" } 
},
  shape: { borderRadius: 16 }
});

export default theme;
