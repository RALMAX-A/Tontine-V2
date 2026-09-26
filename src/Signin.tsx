import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { request } from "./api";

function Signin() {
  const [username, setUsername] = useState("");
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // Basic validation
    if (!username || !nom || !prenom || !email || !telephone || !password || !confirmPassword) {
      setError("Tous les champs sont obligatoires");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      setLoading(false);
      return;
    }

    if (password.length < 8 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
      setError("Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre");
      setLoading(false);
      return;
    }

    try {
      await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, nom, prenom, email, telephone, password }),
      });
      setSuccess("Compte créé avec succès ! Redirection vers la connexion...");
      setLoading(false);

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "La création du compte a échoué");
      setLoading(false);
    }
  };

  return (
    <div
      className=" w-full flex items-center justify-center p-6"
      style={{
        backgroundColor: "#F0FDFA",
        backgroundImage:
          "radial-gradient(circle at top, rgba(20,184,166,0.12), transparent 55%)",
      }}
    >
      <div className="w-full max-w-md space-y-8 bg-white bg-opacity-80 rounded-xl p-8 my-3 shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-teal-800">
            Tontine
          </h1>
          <p className="text-sm text-teal-600">
            Rejoignez notre communauté
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-teal-700 mb-2">
              Nom d'utilisateur
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              minLength={3}
              maxLength={30}
              pattern="[A-Za-z0-9_.-]{3,30}"
              required
              className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="nom" className="block text-sm font-medium text-teal-700 mb-2">
                Nom
              </label>
              <input
                id="nom"
                type="text"
                autoComplete="family-name"
                required
                className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="prenom" className="block text-sm font-medium text-teal-700 mb-2">
                Prénom
              </label>
              <input
                id="prenom"
                type="text"
                autoComplete="given-name"
                required
                className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
              />
            </div>
          </div>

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
            <label htmlFor="telephone" className="block text-sm font-medium text-teal-700 mb-2">
              Téléphone
            </label>
            <input
              id="telephone"
              type="tel"
              autoComplete="tel"
              required
              className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-teal-700 mb-2">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={72}
              className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-teal-700 mb-2">
              Confirmer le mot de passe
            </label>
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={72}
              className="block w-full rounded-md border border-teal-200 bg-white px-3 py-2 text-base font-normal text-teal-700 outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {success && (
            <p className="text-sm text-teal-600">{success}</p>
          )}

          <div className="flex justify-between">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md bg-teal-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              {loading ? "Inscription..." : "S'inscrire"}
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-teal-500">
          Déjà un compte ?
          <Link
            to="/login"
            className="font-medium text-teal-600 hover:text-teal-500"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signin;