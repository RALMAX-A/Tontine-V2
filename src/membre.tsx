import { Plus } from "lucide-react";

function membre() {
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
                                    <tr className="border-b border-gray-400">
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-700">AD</span>
                                                    <span className="font-bold text-slate-800">Aminata Diallo</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+221 77 345 6789 · Actif · 50 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">+221 77 345 6789</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-emerald-100 text-emerald-700 border-none px-3">Actif</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">50 000 F CFA</td>
                                        <td className="hidden lg:table-cell"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-slate-700">3</span></td>
                                        <td className="text-slate-500 hidden md:table-cell text-right">0</td>
                                    </tr>

                                    <tr className="border-b border-gray-400">
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-200 text-sm font-bold text-slate-700">KA</span>
                                                    <span className="font-bold text-slate-800">Kofi Asante</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+233 24 567 8901 · Actif · 75 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">+233 24 567 8901</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-emerald-100 text-emerald-700 border-none px-3">Actif</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">75 000 F CFA</td>
                                        <td className="hidden lg:table-cell"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-slate-700">1</span></td>
                                        <td className="text-emerald-600 font-bold hidden md:table-cell text-right">+75 000 F CFA</td>
                                    </tr>

                                    <tr className="border-b border-gray-400">
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-200 text-sm font-bold text-slate-700">FT</span>
                                                    <span className="font-bold text-slate-800">Fatoumata Traoré</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+225 07 890 1234 · Actif · 50 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">+225 07 890 1234</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-emerald-100 text-emerald-700 border-none px-3">Actif</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">50 000 F CFA</td>
                                        <td className="hidden lg:table-cell"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-slate-700">5</span></td>
                                        <td className="text-slate-500 hidden md:table-cell text-right">0</td>
                                    </tr>

                                    <tr className="border-b border-gray-400">
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-200 text-sm font-bold text-slate-700">MC</span>
                                                    <span className="font-bold text-slate-800">Moussa Coulibaly</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+223 66 012 3456 · En attente · 25 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">+223 66 012 3456</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-amber-100 text-amber-700 border-none px-3">En attente</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">25 000 F CFA</td>
                                        <td className="hidden lg:table-cell"><span className="text-slate-400">—</span></td>
                                        <td className="text-rose-600 font-bold hidden md:table-cell text-right">−25 000 F CFA</td>
                                    </tr>

                                    <tr className="border-b border-gray-400">
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-200 text-sm font-bold text-slate-700">AB</span>
                                                    <span className="font-bold text-slate-800">Aïssatou Bah</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+224 62 234 5678 · Actif · 50 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">+224 62 234 5678</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-emerald-100 text-emerald-700 border-none px-3">Actif</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">50 000 F CFA</td>
                                        <td className="hidden lg:table-cell"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-slate-700">2</span></td>
                                        <td className="text-emerald-600 font-bold hidden md:table-cell text-right">+50 000 F CFA</td>
                                    </tr>

                                    <tr className="border-b border-gray-400">
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-200 text-sm font-bold text-slate-700">SK</span>
                                                    <span className="font-bold text-slate-800">Seydou Keïta</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+223 79 456 7890 · Actif · 50 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">+223 79 456 7890</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-emerald-100 text-emerald-700 border-none px-3">Actif</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">50 000 F CFA</td>
                                        <td className="hidden lg:table-cell"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-slate-700">4</span></td>
                                        <td className="text-slate-500 hidden md:table-cell text-right">0</td>
                                    </tr>

                                    <tr className="border-b border-gray-400">
                                        <td>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-200 text-sm font-bold text-slate-700">MO</span>
                                                    <span className="font-bold text-slate-800">Mariam Ouédraogo</span>
                                                </div>
                                                <div className="text-xs text-slate-600 sm:hidden">+226 70 678 9012 · Suspendu · 50 000 F CFA</div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600 hidden sm:table-cell">+226 70 678 9012</td>
                                        <td className="hidden md:table-cell"><span className="badge bg-rose-100 text-rose-700 border-none px-3">Suspendu</span></td>
                                        <td className="text-slate-700 hidden md:table-cell">50 000 F CFA</td>
                                        <td className="hidden lg:table-cell"><span className="text-slate-400">—</span></td>
                                        <td className="text-rose-600 font-bold hidden md:table-cell text-right">−50 000 F CFA</td>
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
export default membre;