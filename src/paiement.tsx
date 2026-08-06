

function paiement() {
    return (
        <div className="bg-stone-200 min-h-screen pb-10 card">

            <div className="bg-white mx-6 mt-8 rounded-2xl">
                <div className="card-body flex flex-col gap-5">
                    <div>
                        <label className="text-xs font-bold text-yellow-800 uppercase tracking-wide">Groupe</label>
                        <select className="select w-full mt-2 bg-olive-100 border-none focus:outline-none">
                            <option>Tontine Famille Diallo</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-yellow-800 uppercase tracking-wide">Moyen de paiement</label>
                        <select className="select w-full mt-2 bg-olive-100 border-none focus:outline-none">
                            <option>Orange Money</option>
                            <option>MTN Money</option>
                            <option>Moov Money</option>
                            <option>Wave</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-yellow-800 uppercase tracking-wide">Montant (FCFA)</label>
                        <input
                            type="text"
                            placeholder="ex. 50000"
                            className="input w-full mt-2 bg-olive-100 border-none focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-bold text-yellow-800 uppercase tracking-wide">Type</label>
                        <div className="grid grid-cols-3 gap-3 mt-2">
                            <button className="btn bg-olive-100 hover:bg-olive-200 border-none font-bold text-slate-800">
                                Cotisation
                            </button>
                            <button className="btn bg-olive-100 hover:bg-olive-200 border-none font-bold text-slate-800">
                                Versement
                            </button>
                            <button className="btn bg-olive-100 hover:bg-olive-200 border-none font-bold text-slate-800">
                                Pénalité
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-yellow-800 uppercase tracking-wide">Note (optionnel)</label>
                        <textarea
                            placeholder="Ajouter une note..."
                            rows={4}
                            className="textarea w-full mt-2 bg-olive-100 border-none focus:outline-none"
                        ></textarea>
                    </div>

                    <button className="btn bg-teal-900 hover:bg-yellow-900 text-white border-none rounded-lg w-full h-auto py-3 text-base font-bold">
                        Enregistrer le paiement
                    </button>

                </div>
            </div>
        </div>
    )
}

export default paiement