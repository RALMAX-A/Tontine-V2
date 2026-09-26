import { useEffect, useMemo, useState } from "react";
import { request } from "./api";

type Transaction = {
  id: number;
  type: "cotisation" | "versement";
  montant: number;
  date: string;
  statut: string;
  groupe_id: number;
  groupe: string;
};

function Historique() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    request<{ transactions: Transaction[] }>("/historique")
      .then((result) => {
        if (active) setTransactions(result.transactions);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Impossible de charger l'historique");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredTransactions = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("fr");
    if (!normalizedSearch) return transactions;
    return transactions.filter((transaction) =>
      `${transaction.groupe} ${transaction.type} ${transaction.statut}`
        .toLocaleLowerCase("fr")
        .includes(normalizedSearch),
    );
  }, [search, transactions]);

  return (
    <section className="min-h-screen bg-stone-100 p-5 sm:p-8">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Historique des transactions</h1>
          <input
            type="search"
            aria-label="Rechercher dans l'historique"
            placeholder="Rechercher un groupe ou un type..."
            className="input input-bordered w-full sm:max-w-sm"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-100 p-3 text-red-800">{error}</p>}
        {loading ? (
          <p className="py-8 text-center text-slate-600">Chargement de l'historique...</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="table w-full">
              <thead>
                <tr className="bg-teal-50 text-left uppercase text-slate-600">
                  <th>Date</th>
                  <th>Groupe</th>
                  <th>Type</th>
                  <th>Statut</th>
                  <th className="text-right">Montant</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={`${transaction.type}-${transaction.id}`}>
                    <td>{new Date(transaction.date).toLocaleDateString("fr-FR")}</td>
                    <td>{transaction.groupe}</td>
                    <td>{transaction.type === "cotisation" ? "Cotisation" : "Versement reçu"}</td>
                    <td><span className="badge badge-outline">{transaction.statut}</span></td>
                    <td className="text-right font-semibold">
                      {new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Number(transaction.montant))} F CFA
                    </td>
                  </tr>
                ))}
                {!filteredTransactions.length && (
                  <tr><td colSpan={5} className="py-8 text-center text-slate-500">Aucune transaction à afficher.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Historique;
