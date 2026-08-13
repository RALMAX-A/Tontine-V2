import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { validateCredentials } from "./utils/fonction";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call
    setTimeout(() => {
      // Simple validation for demo
      if (validateCredentials(email, password)) {
        // Navigate to dashboard on successful login
        navigate("/dashboard");
      } else {
        setError("Email ou mot de passe incorrect");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.12),_transparent_55%)] flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 bg-white bg-opacity-80 rounded-xl p-8 shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-teal-800">
            Tontine
          </h1>
          <p className="text-sm text-teal-600">
            Gestion simple de votre tontine
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-teal-700 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-teal-700 mb-2">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <div className="flex justify-between">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md bg-teal-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-teal-500">
          Pas de compte ?
          <Link
            to="/signin"
            className="font-medium text-teal-600 hover:text-teal-500"
          >
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;