import { useState } from "react";
import { Box } from "@mui/material";
import AuthLayout from "../components/Auth/AuthLayout";
import LoginForm from "../components/Auth/LoginForm";
import RegisterForm from "../components/Auth/RegisterForm";

// ✅ import background if inside src/images
import bg from "../images/logi_bg.jpg";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    // Background wrapper
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `url(${bg})`, // if in public/, use "url('/bg_webapp.jpeg')"
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <AuthLayout>
        {mode === "login" ? (
          <LoginForm goRegister={() => setMode("register")} />
        ) : (
          <RegisterForm goLogin={() => setMode("login")} />
        )}
      </AuthLayout>
    </Box>
  );
}
