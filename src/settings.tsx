import { useState, type FormEvent } from "react";
import { useAuth } from "./AuthContext";
import { request } from "./api";

function Settings() {
  const { user, updateUser } = useAuth();
  const [username, setUsername] = useState(user?.username || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (newPassword && newPassword !== confirmPassword) {
      setError("Les nouveaux mots de passe ne correspondent pas.");
      return;
    }
    if (newPassword && (
      newPassword.length < 8
      || !/[a-z]/.test(newPassword)
      || !/[A-Z]/.test(newPassword)
      || !/\d/.test(newPassword)
    )) {
      setError("Le mot de passe doit contenir 8 caractères, une majuscule, une minuscule et un chiffre.");
      return;
    }

    setSaving(true);
    try {
      const response = await request<{ user: NonNullable<typeof user> }>("/user/profile", {
        method: "PUT",
        body: JSON.stringify({
          username,
          currentPassword,
          ...(newPassword ? { newPassword } : {}),
        }),
      });
      updateUser(response.user);
      setSuccess("Votre profil a été mis à jour.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "La mise à jour du profil a échoué");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="min-h-screen bg-stone-100 p-5 sm:p-8">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Paramètres du profil</h1>
        <p className="mt-2 text-sm text-slate-600">Connecté en tant que {user?.email}</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="profileUsername" className="mb-1 block text-sm font-medium">Nom d'utilisateur</label>
            <input
              id="profileUsername"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="input input-bordered w-full"
              minLength={3}
              maxLength={30}
              pattern="[A-Za-z0-9_.-]{3,30}"
              required
            />
          </div>
          <div>
            <label htmlFor="currentPassword" className="mb-1 block text-sm font-medium">Mot de passe actuel (requis pour enregistrer)</label>
            <input id="currentPassword" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className="input input-bordered w-full" required />
          </div>
          <div>
            <label htmlFor="newPassword" className="mb-1 block text-sm font-medium">Nouveau mot de passe (facultatif)</label>
            <input id="newPassword" type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="input input-bordered w-full" minLength={8} maxLength={72} />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="mb-1 block text-sm font-medium">Confirmer le nouveau mot de passe</label>
            <input id="confirmPassword" type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="input input-bordered w-full" minLength={8} maxLength={72} />
          </div>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {success && <p role="status" className="text-sm text-emerald-700">{success}</p>}
          <button type="submit" className="btn btn-primary w-full" disabled={saving}>{saving ? "Enregistrement..." : "Enregistrer les modifications"}</button>
        </form>
      </div>
    </section>
  );
}

export default Settings;
