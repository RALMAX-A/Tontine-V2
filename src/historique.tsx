

function historique() {
    return (
        <div className="bg-stone-200">
            <div className="mx-6  mt-10">
                <div className="card card-border  rounded-2xl">
                    <div className="card-body">
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
                            <h2 className="text-xl font-bold text-slate-800 card-title" style={{ fontSize: "24px" }}>Historique</h2>
                            <div className="flex items-center gap-3 w-full md:w-auto">
                                <input
                                    type="text"
                                    placeholder="Rechercher un membre..."
                                    className="input input-bordered w-full md:w-72"
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-gray-400">
                            <table className="table w-full">
                                <thead>
                                    <tr className="text-xs text-red-00 uppercase bg-green-100 border-b border-gray-400">
                                        <th className="font-bold">Date</th>
                                        <th className="font-bold">Membre</th>
                                        <th className="font-bold hidden sm:table-cell">Groupe</th>
                                        <th className="font-bold hidden md:table-cell">Type</th>
                                        <th className="font-bold hidden md:table-cell">Montant</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-400">
                                        <td className="text-slate-600 hidden sm:table-cell">23 Janvier  2026</td>
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-700">AD</span>
                                                    <span className="font-bold text-slate-800">Aminata Diallo</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+221 77 345 6789 · Actif · 50 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">Famille Diallo</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-emerald-100 text-emerald-700 border-none px-3">Cotisation</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">50 000 F CFA</td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default historique;