import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { request } from "./api";

type DashboardData = {
  solde: number;
  totalCotise: number;
  totalRecu: number;
  groupesActifs: {
    id: number;
    nom: string;
    montant_cotisation: number;
    devise: string;
    nombre_membres: number;
    cagnotte: number;
    frequence: string;
  }[];
  prochainesEcheances: {
    groupe_id: number;
    groupe: string;
    numero_cycle: number;
    date_echeance: string;
  }[];
  activiteRecente: {
    id: number;
    type: "cotisation" | "versement";
    montant: number;
    date: string;
    groupe: string;
    statut: string;
  }[];
};

function formatAmount(value: number) {
  return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Number(value))} F CFA`;
}

function formatDate(value: string) {
  return new Date(`${value.slice(0, 10)}T12:00:00`).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    request<DashboardData>("/dashboard")
      .then((result) => {
        if (active) setData(result);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Impossible de charger le tableau de bord");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p className="p-8 text-center">Chargement du tableau de bord...</p>;
  if (error) return <p role="alert" className="m-6 rounded-lg bg-red-100 p-4 text-red-800">{error}</p>;
  if (!data) return null;

  return (
    <section className="min-h-screen bg-stone-100 p-5 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-slate-900">Bonjour {user?.prenom || user?.username}</h1>
          <p className="mt-1 text-slate-600">Voici le résumé de vos tontines.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-2xl bg-gradient-to-r from-teal-900 to-emerald-700 p-6 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-100">Solde net</p>
            <p className="mt-3 text-2xl font-bold">{formatAmount(data.solde)}</p>
            <p className="mt-2 text-xs text-teal-100">Versements reçus moins cotisations payées</p>
          </article>
          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Total cotisé</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{formatAmount(data.totalCotise)}</p>
          </article>
          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Groupes actifs</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{data.groupesActifs.length}</p>
          </article>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Mes groupes actifs</h2>
              <Link to="/groupes" className="text-sm font-semibold text-teal-800">Gérer les groupes</Link>
            </div>
            {data.groupesActifs.length === 0 ? (
              <div className="rounded-xl bg-white p-6 text-slate-600">
                Vous n'avez pas encore de groupe actif. <Link to="/groupes" className="font-semibold text-teal-800">Créer ou rejoindre un groupe</Link>.
              </div>
            ) : (
              <div className="space-y-3">
                {data.groupesActifs.map((group) => (
                  <Link key={group.id} to={`/groupes/${group.id}`} className="block rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md">
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-slate-900">{group.nom}</h3>
                        <p className="mt-1 text-sm text-slate-500">{group.nombre_membres} membres · {group.frequence}</p>
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{formatAmount(group.montant_cotisation)}</span>
                    </div>
                    <p className="mt-4 text-sm text-slate-600">Cagnotte du cycle : {formatAmount(group.cagnotte)}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <div className="space-y-8">
            <section className="rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Prochaines échéances</h2>
              {data.prochainesEcheances.length === 0 ? (
                <p className="mt-3 text-sm text-slate-600">Aucune échéance à venir n'est planifiée.</p>
              ) : (
                <ul className="mt-3 divide-y divide-slate-100">
                  {data.prochainesEcheances.map((deadline) => (
                    <li key={`${deadline.groupe_id}-${deadline.numero_cycle}`} className="py-3">
                      <p className="font-semibold text-slate-800">{deadline.groupe}</p>
                      <p className="text-sm text-slate-500">Cycle {deadline.numero_cycle} · {formatDate(deadline.date_echeance)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Activité récente</h2>
                <Link to="/historique" className="text-sm font-semibold text-teal-800">Tout voir</Link>
              </div>
              {data.activiteRecente.length === 0 ? (
                <p className="mt-3 text-sm text-slate-600">Aucune transaction pour le moment.</p>
              ) : (
                <ul className="mt-3 divide-y divide-slate-100">
                  {data.activiteRecente.map((activity) => (
                    <li key={`${activity.type}-${activity.id}`} className="py-3">
                      <div className="flex justify-between gap-2">
                        <span className="font-semibold text-slate-800">{activity.type === "cotisation" ? "Cotisation" : "Versement reçu"}</span>
                        <span className="text-sm font-semibold">{formatAmount(activity.montant)}</span>
                      </div>
                      <p className="text-sm text-slate-500">{activity.groupe} · {formatDate(activity.date)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
