"use client";

import { mockUsers } from "@/lib/data";
import type { User } from "@/lib/types";
import {
  createContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from "react";

// TODO: Replace with actual Firebase Auth
const FAKE_DELAY = 1000;

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for an existing session
    setLoading(true);
    const sessionUser = sessionStorage.getItem("connect-ai-user");
    setTimeout(() => {
      if (sessionUser) {
        setUser(JSON.parse(sessionUser));
      }
      setLoading(false);
    }, FAKE_DELAY / 2);
  }, []);

  const login = useCallback(async (email: string, pass: string) => {
    setLoading(true);
    console.log(`Attempting to log in with email: ${email} and pass: ${pass}`);
    await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY));
    const loggedInUser = mockUsers.find(u => u.email === email) || mockUsers[0];
    setUser(loggedInUser);
    sessionStorage.setItem("connect-ai-user", JSON.stringify(loggedInUser));
    setLoading(false);
  }, []);

  const signup = useCallback(async (name: string, email: string, pass: string) => {
    setLoading(true);
    console.log(`Attempting to sign up with name: ${name}, email: ${email} and pass: ${pass}`);
    await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY));
    const newUser = { ...mockUsers[0], id: Date.now().toString(), name, email };
    setUser(newUser);
    sessionStorage.setItem("connect-ai-user", JSON.stringify(newUser));
    setLoading(false);
  }, []);


  const logout = useCallback(async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY / 2));
    setUser(null);
    sessionStorage.removeItem("connect-ai-user");
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
