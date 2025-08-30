import { useState } from "react";
import {
  Alert, Button, CircularProgress, IconButton, InputAdornment,
  Link, Stack, TextField, Typography
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useAuth } from "../../context/AuthContext";

export default function RegisterForm({ goLogin }: { goLogin: () => void }) {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setOk(null);
    setLoading(true);
    try {
      await register(email.trim(), username.trim(), password);
      setOk("Registration successful. Please log in.");
      setEmail(""); setUsername(""); setPassword("");
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Could not register";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        {errorMsg && <Alert severity="error">{errorMsg}</Alert>}
        {ok && <Alert severity="success">{ok}</Alert>}

        <TextField label="Username" value={username}
          onChange={(e) => setUsername(e.target.value)} fullWidth required autoComplete="username" />
        <TextField label="Email" type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} fullWidth required autoComplete="email" />
        <TextField
          label="Password"
          type={showPw ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          required
          autoComplete="new-password"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPw((s) => !s)} edge="end">
                  {showPw ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />
        <Button type="submit" variant="contained" size="large" disabled={loading}>
          {loading ? <CircularProgress size={24} /> : "Create account"}
        </Button>

        <Typography variant="body2" color="text.secondary">
          Already have an account?{" "}
          <Link component="button" onClick={goLogin}>Log in</Link>
        </Typography>
      </Stack>
    </form>
  );
}
