import { useEffect, useState } from 'react';
import { request } from "./api";

type Membre = {
    nom: string;
    prenom: string;
    telephone: string;
    statut: string;
};

function statutStyle(statut: string) {
    if (statut === "actif" || statut === "inactif" || statut === "suspendu") {
        return STATUT_STYLES[statut];
    }
    return "bg-gray-100 text-gray-700";
}

const STATUT_STYLES = {
    actif: "bg-emerald-200 text-emerald-700",
    inactif: "bg-red-200 text-red-700",
    suspendu: "bg-amber-200 text-amber-700" // Couleur "warning" (orange/jaune)
};
function Membre() {
    const [data, setData] = useState<Membre[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        request<Membre[]>("/membres")
            .then((members) => setData(members))
            .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "Impossible de charger les membres"));
    }, []);


    return (
        <div className="bg-stone-200">
            <div className="mx-6  mt-10">
                <div className="card card-border  rounded-2xl">
                    <div className="card-body">
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
                            <h2 className="text-xl font-bold text-slate-800 card-title" style={{ fontSize: "24px" }}>Membres</h2>
                            <div className="flex items-center gap-3 w-full md:w-auto">
                                <input
                                    type="text"
                                    placeholder="Rechercher un membre..."
                                    className="input input-bordered w-full md:w-72"
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-gray-400">
                            {error && <p role="alert" className="p-4 text-red-700">{error}</p>}
                            <table className="table w-full">
                                <thead>
                                    <tr className="text-xs text-red-00 uppercase bg-green-100 border-b border-gray-400">
                                        <th className="font-bold">Membre</th>
                                        <th className="font-bold hidden sm:table-cell">Téléphone</th>
                                        <th className="font-bold hidden md:table-cell">Statut</th>
                                        <th className="font-bold hidden md:table-cell">Contribution</th>
                                        <th className="font-bold hidden lg:table-cell">Rang</th>
                                        <th className="font-bold hidden md:table-cell text-right">Solde</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((d, i) => (
                                        <tr key={i} className="border-b border-gray-400">
                                            <td>
                                                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                    <div className="flex items-center gap-3">
                                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-700">AD</span>
                                                        <span className="font-bold text-slate-800">{d.nom} {d.prenom} </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="text-slate-600 hidden sm:table-cell">{d.telephone} </td>
                                            <td className="hidden md:table-cell"><span className={`badge border-none px-3 ${statutStyle(d.statut)}`}>{d.statut}</span></td>

                                            <td className="text-slate-700 hidden md:table-cell"></td>

                                            <td className="hidden lg:table-cell"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-slate-700">3</span></td>

                                            <td className="text-slate-500 hidden md:table-cell text-right"></td>
                                        </tr>
                                    ))}

                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Membre;