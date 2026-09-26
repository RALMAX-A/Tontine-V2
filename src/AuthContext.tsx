import { createContext, useContext } from "react";

export type User = {
  id: number;
  username: string;
  email: string;
  nom: string;
  prenom: string;
  telephone: string | null;
};

export type AuthContextValue = {
  user: User | null;
  loading: boolean;
  error: string;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateUser: (user: User) => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé dans AuthProvider");
  }
  return context;
}
