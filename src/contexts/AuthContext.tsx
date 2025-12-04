// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";

type User = { name: string; email?: string } | null;
type AuthContextType = {
  user: User;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
};

const STORAGE_KEY = "admin_auth_token";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  // read stored token on mount
  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEY);
    if (token) {
      // For demo: token contains JSON user info. In real app: validate token with server.
      try {
        const parsed = JSON.parse(token);
        setUser(parsed.user || { name: parsed.name || "Admin User" });
      } catch {
        setUser({ name: "Admin User" });
      }
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    // Mock login — replace with real API call.
    // Accept any non-empty credentials for demo.
    if (!username || !password) throw new Error("Provide username and password");

    // simulate API delay (optional)
    await new Promise((r) => setTimeout(r, 300));

    // create mock token (in real app you would get a token from server)
    const mockToken = JSON.stringify({ user: { name: username, email: `${username}@example.com` } });

    localStorage.setItem(STORAGE_KEY, mockToken);
    setUser({ name: username, email: `${username}@example.com` });
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
