import React, { useEffect, useState } from 'react';
import { getStatusClass } from './utils/fonction';

type Groupe = {
    nom: string;
    description: string;
    mise: number;
    devise: string;
    statut: string;
    date: string;
};


function Groupes() {

    const [data, setData] = useState<Groupe[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/groupes')
            .then(res => res.json())
            .then((data: Groupe[]) => setData(data))
            .catch(err => console.log(err));
    }, []);

    return (
        data.map((g, i) => (<div className="min-h-screen bg-stone-200 flex items-start p-10">
            <div className="w-full rounded-2xl bg-white shadow-sm overflow-hidden border border-black/5" key={i}>
                {/* Barre d'accent en haut (verte = statut Actif) */}
                <div className="h-2 bg-[#1B4332]" />

                <div className="p-8 ">
                    {/* En-tête : nom du groupe + badge statut */}
                    <div className="flex items-start justify-between">
                        <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                            {g.nom}
                        </h2>
                        <span className={`badge border-none px-3 ${getStatusClass(g.statut)}`}>
                            {g.statut}
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">Mensuel · 8 membres</p>

                    {/* Chiffres clés */}
                    <div className="mt-6 grid grid-cols-3 gap-6">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Mise</p>
                            <p className="mt-1 text-lg font-semibold text-gray-900 police-nombre">
                                {g.mise} <span className="text-sm font-normal text-gray-500">{g.devise}</span>
                            </p>
                        </div>
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Cagnotte</p>
                            <p className="mt-1 text-lg font-semibold text-gray-900 police-nombre">
                                400 000 <span className="text-sm font-normal text-gray-500">F CFA</span>
                            </p>
                        </div>
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Prochain</p>
                            <p className="mt-1 text-lg font-semibold text-gray-900 police-nombre">15 Aug 2026</p>
                        </div>
                    </div>

                    {/* Progression du cycle */}
                    <div className="mt-6">
                        <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>Progression du cycle</span>
                            <span>Cycle 3/8</span>
                        </div>
                        <div className="mt-2 h-2 w-full rounded-full ">
                            <progress className="progress progress-success w-full" value="40" max="100"></progress>
                        </div>
                    </div>

                    {/* Prochain bénéficiaire */}
                    <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE6DE] text-sm font-semibold text-[#1B4332]">
                                AD
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Prochain bénéficiaire</p>
                                <p className="text-sm font-semibold text-gray-900">Aminata Diallo</p>
                            </div>
                        </div>
                        <a href="#" className="text-sm font-medium text-gray-900 hover:text-[#1B4332] transition-colors">
                            Voir détails →
                        </a>
                    </div>
                </div>
            </div>
        </div>))
    )
}

export default Groupes