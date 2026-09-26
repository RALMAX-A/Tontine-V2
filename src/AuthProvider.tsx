import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ApiError, request } from "./api";
import { AuthContext, type User } from "./AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const authRevision = useRef(0);

  const refreshUser = useCallback(async () => {
    const revision = ++authRevision.current;
    setLoading(true);
    setError("");
    try {
      const response = await request<{ user: User }>("/auth/me");
      if (revision === authRevision.current) setUser(response.user);
    } catch (cause) {
      if (revision === authRevision.current) {
        if (cause instanceof ApiError && cause.status === 401) {
          setUser(null);
        } else {
          setError(cause instanceof Error ? cause.message : "Impossible de vérifier la session");
        }
      }
    } finally {
      if (revision === authRevision.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (identifier: string, password: string) => {
    const response = await request<{ user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ identifier, password }),
    });
    authRevision.current += 1;
    setUser(response.user);
    setError("");
    setLoading(false);
  }, []);

  const logout = useCallback(async () => {
    await request<void>("/auth/logout", { method: "POST" });
    authRevision.current += 1;
    setUser(null);
    setError("");
    setLoading(false);
  }, []);

  const updateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, refreshUser, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}
