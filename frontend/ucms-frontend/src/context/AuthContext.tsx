import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { login as apiLogin, registerUser as apiRegister } from "../api";
import type { User } from "../types";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // load from localStorage on startup
  useEffect(() => {
    const raw = localStorage.getItem("ucms_user");
    if (raw) {
      try { setUser(JSON.parse(raw)); } catch {}
    }
    setLoading(false);
  }, []);

  async function login(email: string, password: string) {
    const u = await apiLogin(email, password);
    setUser(u);
    localStorage.setItem("ucms_user", JSON.stringify(u));
  }

  async function register(email: string, username: string, password: string) {
    const u = await apiRegister(email, username, password);
    // after successful register, do NOT auto-login; UX: go back to login page
    // If you prefer auto-login, call setUser(u) instead.
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("ucms_user");
  }

  const value = useMemo(
    () => ({ user, loading, login, register, logout, isAdmin: !!user?.adminPrivilege }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
