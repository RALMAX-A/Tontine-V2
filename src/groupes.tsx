import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { request } from "./api";

type Group = {
  id: number;
  nom: string;
  description: string | null;
  montant_cotisation: number;
  devise: string;
  date_debut: string;
  frequence: string;
  statut: string;
  code_invitation?: string;
  nombre_membres?: number;
  cagnotte?: number;
};

type Member = {
  id: number;
  username: string;
  nom: string;
  prenom: string;
  position: number | null;
};

function formatAmount(value: number, currency = "XAF") {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Number(value))
    + ` ${currency}`;
}

function Groupes() {
  const { id } = useParams();
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [nom, setNom] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [dateDebut, setDateDebut] = useState(new Date().toISOString().slice(0, 10));
  const [frequence, setFrequence] = useState("mensuel");
  const [invitationCode, setInvitationCode] = useState("");
  const [createdCode, setCreatedCode] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    const load = id
      ? request<{ groupe: Group; membres: Member[] }>(`/groupes/${id}`).then((data) => {
        if (active) {
          setSelectedGroup(data.groupe);
          setMembers(data.membres);
        }
      })
      : request<{ groupes: Group[] }>("/groupes").then((data) => {
        if (active) {
          setGroups(data.groupes);
          setSelectedGroup(null);
        }
      });
    load.catch((cause: unknown) => {
      if (active) {
        setError(cause instanceof Error ? cause.message : "Impossible de charger les groupes");
      }
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await request<{ groupe: { code_invitation: string } }>("/groupes", {
        method: "POST",
        body: JSON.stringify({
          nom,
          description,
          montantCotisation: Number(amount),
          dateDebut,
          frequence,
        }),
      });
      setCreatedCode(result.groupe.code_invitation);
      setMessage("Groupe créé. Partagez ce code pour inviter des membres.");
      setNom("");
      setDescription("");
      setAmount("");
      const refreshed = await request<{ groupes: Group[] }>("/groupes");
      setGroups(refreshed.groupes);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "La création du groupe a échoué");
    } finally {
      setSaving(false);
    }
  };

  const handleJoin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await request<{ message: string }>("/groupes/join", {
        method: "POST",
        body: JSON.stringify({ codeInvitation: invitationCode }),
      });
      setMessage(result.message);
      setInvitationCode("");
      const refreshed = await request<{ groupes: Group[] }>("/groupes");
      setGroups(refreshed.groupes);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Impossible de rejoindre ce groupe");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-8 text-center">Chargement des groupes...</p>;
  if (error && id && !selectedGroup) {
    return <p role="alert" className="m-6 text-red-700">{error}</p>;
  }

  if (id && selectedGroup) {
    return (
      <section className="min-h-screen bg-stone-100 p-6 sm:p-10">
        <div className="mx-auto max-w-4xl rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <Link to="/groupes" className="text-sm font-semibold text-teal-800">← Tous les groupes</Link>
          <h1 className="mt-5 text-2xl font-bold text-slate-900">{selectedGroup.nom}</h1>
          <p className="mt-2 text-slate-600">{selectedGroup.description || "Aucune description"}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            <div><dt className="text-sm text-slate-500">Cotisation</dt><dd className="font-semibold">{formatAmount(selectedGroup.montant_cotisation, selectedGroup.devise)}</dd></div>
            <div><dt className="text-sm text-slate-500">Fréquence</dt><dd className="font-semibold">{selectedGroup.frequence}</dd></div>
            <div><dt className="text-sm text-slate-500">Début du cycle</dt><dd className="font-semibold">{new Date(selectedGroup.date_debut).toLocaleDateString("fr-FR")}</dd></div>
          </dl>
          <p className="mt-6 rounded-lg bg-teal-50 p-3 text-sm">
            Code d'invitation : <strong className="font-mono">{selectedGroup.code_invitation}</strong>
          </p>
          <h2 className="mt-8 text-xl font-bold">Membres ({members.length})</h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {members.map((member) => (
              <li key={member.id} className="flex justify-between py-3">
                <span>{member.prenom} {member.nom} <span className="text-sm text-slate-500">@{member.username}</span></span>
                <span className="text-sm text-slate-500">{member.position ? `Position ${member.position}` : "Membre"}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-stone-100 p-5 sm:p-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Mes groupes</h1>
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-100 p-3 text-red-800">{error}</p>}
        {message && <p role="status" className="mb-4 rounded-lg bg-teal-50 p-3 text-teal-900">{message}</p>}
        {createdCode && <p className="mb-4 rounded-lg border border-teal-200 bg-white p-3 font-mono text-lg">{createdCode}</p>}

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {groups.length === 0 && <p className="rounded-xl bg-white p-6 text-slate-600">Vous n'êtes membre d'aucun groupe pour le moment.</p>}
            {groups.map((group) => (
              <article key={group.id} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{group.nom}</h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {group.nombre_membres} membres · {group.frequence} · {group.statut}
                    </p>
                  </div>
                  <Link to={`/groupes/${group.id}`} className="btn btn-outline btn-sm">Voir les détails</Link>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <p><span className="block text-xs uppercase text-slate-500">Cotisation</span><strong>{formatAmount(group.montant_cotisation, group.devise)}</strong></p>
                  <p><span className="block text-xs uppercase text-slate-500">Cagnotte du cycle</span><strong>{formatAmount(group.cagnotte || 0, group.devise)}</strong></p>
                  <p><span className="block text-xs uppercase text-slate-500">Code d'invitation</span><strong className="font-mono">{group.code_invitation}</strong></p>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-6">
            <form onSubmit={handleJoin} className="space-y-3 rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold">Rejoindre un groupe</h2>
              <label htmlFor="invitationCode" className="block text-sm text-slate-700">Code d'invitation</label>
              <input
                id="invitationCode"
                value={invitationCode}
                onChange={(event) => setInvitationCode(event.target.value.toUpperCase())}
                className="input input-bordered w-full font-mono"
                minLength={12}
                maxLength={12}
                required
              />
              <button className="btn btn-primary w-full" disabled={saving}>Rejoindre</button>
            </form>

            <form onSubmit={handleCreate} className="space-y-3 rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold">Créer un groupe</h2>
              <label htmlFor="groupName" className="block text-sm text-slate-700">Nom du groupe</label>
              <input id="groupName" value={nom} onChange={(event) => setNom(event.target.value)} className="input input-bordered w-full" maxLength={100} required />
              <label htmlFor="groupDescription" className="block text-sm text-slate-700">Description (facultatif)</label>
              <textarea id="groupDescription" value={description} onChange={(event) => setDescription(event.target.value)} className="textarea textarea-bordered w-full" maxLength={2000} />
              <label htmlFor="groupAmount" className="block text-sm text-slate-700">Cotisation (FCFA)</label>
              <input id="groupAmount" type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} className="input input-bordered w-full" required />
              <label htmlFor="frequency" className="block text-sm text-slate-700">Fréquence</label>
              <select id="frequency" value={frequence} onChange={(event) => setFrequence(event.target.value)} className="select select-bordered w-full">
                <option value="mensuel">Mensuelle</option>
                <option value="hebdomadaire">Hebdomadaire</option>
              </select>
              <label htmlFor="startDate" className="block text-sm text-slate-700">Date de début</label>
              <input id="startDate" type="date" value={dateDebut} onChange={(event) => setDateDebut(event.target.value)} className="input input-bordered w-full" required />
              <button className="btn btn-primary w-full" disabled={saving}>{saving ? "Enregistrement..." : "Créer le groupe"}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Groupes;
