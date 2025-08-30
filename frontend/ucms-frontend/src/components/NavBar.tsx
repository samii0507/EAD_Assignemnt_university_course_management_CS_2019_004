// src/components/NavBar.tsx
import { AppBar, Toolbar, Typography, Box, Button, IconButton } from "@mui/material";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function NavBar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (to: string) => pathname === to;

  const navButtonSx = (to: string) => ({
    px: 1.5,
    color: "text.primary",
    textTransform: "none",
    fontWeight: isActive(to) ? 700 : 500,
    opacity: isActive(to) ? 1 : 0.85,
    position: "relative",
    "&:hover": { opacity: 1 },
    "&::after": {
      content: '""',
      position: "absolute",
      left: 8,
      right: 8,
      bottom: -6,
      height: 3,
      borderRadius: 3,
      background: isActive(to) ? "#264b8b" : "transparent", 
      transition: "all .2s ease",
    },
  });

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={1}
      sx={{
        backdropFilter: "saturate(180%) blur(6px)",
        backgroundColor: "rgba(255,255,255,0.9)",
      }}
    >
      <Toolbar sx={{ gap: 2, position: "relative" }}>
        {/* Left: brand + primary nav */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, cursor: "pointer" }}
            onClick={() => navigate(user ? "/courses" : "/auth")}
          >
            eKelaniya
          </Typography>

          {user && (
            <>
              <Button sx={navButtonSx("/courses")} onClick={() => navigate("/courses")}>
                All Courses
              </Button>
              <Button sx={navButtonSx("/my-courses")} onClick={() => navigate("/my-courses")}>
                My Courses
              </Button>
              <Button sx={navButtonSx("/results")} onClick={() => navigate("/results")}>
                Results
              </Button>
            </>
          )}
        </Box>

        
        {user && isAdmin && (
          <Box sx={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
            <Button
              size="small"
              startIcon={<AdminPanelSettingsRoundedIcon />}
              variant={isActive("/admin") ? "contained" : "outlined"}
              onClick={() => navigate("/admin")}
              sx={{
                textTransform: "none",
                borderColor: isActive("/admin") ? "transparent" : "#264b8b",
                bgcolor: isActive("/admin") ? "#264b8b" : "transparent",
                color: isActive("/admin") ? "white" : "#264b8b",
                "&:hover": {
                  bgcolor: isActive("/admin") ? "#1d3a6a" : "rgba(38,75,139,0.08)",
                  borderColor: "#264b8b",
                },
              }}
            >
              Admin Dashboard
            </Button>
          </Box>
        )}

        {/* Right: user + logout */}
         <Box sx={{ display: "flex", alignItems: "center", gap: 2, ml: "auto" }}>
          {user && (
            <>
              <Typography variant="body2">
                Welcome <b>{user.username}</b>
              </Typography>

              {/* Logout icon button */}
              <IconButton
                size="small"
                color="primary"
                onClick={() => {
                  logout();
                  navigate("/auth");
                }}
                sx={{
                  bgcolor: "#264b8b",
                  color: "white",
                  "&:hover": { bgcolor: "#1d3a6a" },
                }}
                aria-label="Logout"
                title="Logout"
              >
                <LogoutRoundedIcon />
              </IconButton>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
