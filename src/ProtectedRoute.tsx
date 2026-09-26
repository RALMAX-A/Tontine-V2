import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading, error, refreshUser } = useAuth();

  if (loading) {
    return <p className="p-8 text-center">Vérification de la session...</p>;
  }
  if (error) {
    return (
      <div className="p-8 text-center" role="alert">
        <p className="mb-3 text-red-700">{error}</p>
        <button className="btn btn-primary" onClick={() => void refreshUser()}>
          Réessayer
        </button>
      </div>
    );
  }
  return user ? children : <Navigate to="/login" replace />;
}
