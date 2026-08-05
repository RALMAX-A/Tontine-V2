function Groupe() {
    return (
        <div className="bg-stone-200 pb-15">
            {/* card d'etats */}
            <div className="mt-6 flex flex-col gap-3 p-4 sm:p-6 md:flex-row md:flex-wrap">
                <div className="card card-border bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-700 w-full md:w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.75rem)]">
                    <div className="text-white card-body">
                        <h2 className="card-title" style={{ color: "white", fontWeight: "bold", marginBottom: "9px" }}>CAGNOTTE TOTALE</h2>
                        <p className="text-left text-2xl font-extrabold sm:text-3xl">
                            1 450 000 F CFA
                        </p>
                        <p className="text-left">
                            Sur 4 groupes
                        </p>
                    </div>
                </div>

                <div className="card card-border bg-olive-100 w-full md:w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.75rem)]">
                    <div className="card-body">
                        <h2 className="card-title" style={{ fontWeight: "bold", marginBottom: "9px" }}>MEMBRES ACTIFS</h2>
                        <p className="text-left text-2xl font-extrabold sm:text-3xl">
                            8
                        </p>
                        <p className="text-left">
                            8 dans ce cycle
                        </p>
                    </div>
                </div>

                <div className="card card-border bg-olive-100 w-full md:w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.75rem)]">
                    <div className="card-body">
                        <h2 className="card-title" style={{ fontWeight: "bold", marginBottom: "9px" }}>PROCHAIN VERSEMENT</h2>
                        <p className="text-left text-2xl font-extrabold sm:text-3xl">
                            15 Aout
                        </p>
                        <p className="text-left">
                            Aminata Diallo : 400 000
                        </p>
                    </div>
                </div>

                <div className="card card-border bg-olive-100 w-full md:w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.75rem)]">
                    <div className="card-body">
                        <h2 className="card-title" style={{ fontWeight: "bold", marginBottom: "9px" }}>RETARD</h2>
                        <p className="text-left text-2xl font-extrabold sm:text-3xl">
                            2
                        </p>
                        <p className="text-left">
                            Membres en defaut
                        </p>
                    </div>
                </div>
            </div>

            {/* groupes actifs */}
            <div className="mt-4 flex flex-col gap-3 p-4 sm:p-8">
                <div className="mb-2 ml-0 sm:ml-5">
                    <h2 className="text-left card-title">GROUPES ACTIFS</h2>
                </div>
                <div className="mx-0 flex flex-col gap-2 sm:mx-10">
                    <div className="card card-border bg-olive-100 w-full">
                        <div className="card-body">
                            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex items-start gap-2">
                                    <span className="mt-0.5 inline-block h-2.5 w-2.5 rounded-full bg-primary"></span>
                                    <div className="min-w-0">
                                        <h2 className="card-title" style={{ fontWeight: "bold", marginBottom: "9px" }}>Tontine famille OUATTARA</h2>
                                        <p className="text-xs leading-5">8 membres . Mensuel . Mise 50 000 F CFA</p>
                                    </div>
                                </div>
                                <div className="text-left sm:text-right">
                                    <span className="text-sm font-bold card-title">400 000 F CFA</span>
                                    <p className="text-[12px]">Prochain versement : 15 Aout 2025</p>
                                </div>
                            </div>
                            <p className="text-left text-sm sm:text-[15px]">Beneficiaire : <span className="font-bold">Ariel OUATTARA </span></p>
                            <progress className="progress progress-primary w-full" value="40" max="100"></progress>
                        </div>
                    </div>

                    <div className="card card-border bg-olive-100 w-full">
                        <div className="card-body">
                            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex items-start gap-2">
                                    <span className="mt-0.5 inline-block h-2.5 w-2.5 rounded-full bg-secondary"></span>
                                    <div className="min-w-0">
                                        <h2 className="card-title" style={{ fontWeight: "bold", marginBottom: "9px" }}>Tontine famille SORO</h2>
                                        <p className="text-xs leading-5">8 membres . Mensuel . Mise 50 000 F CFA</p>
                                    </div>
                                </div>
                                <div className="text-left sm:text-right">
                                    <span className="text-sm font-bold card-title">400 000 F CFA</span>
                                    <p className="text-[12px]">Prochain versement : 15 Aout 2025</p>
                                </div>
                            </div>
                            <p className="text-left text-sm sm:text-[15px]">Beneficiaire : <span className="font-bold">Ariel SORO </span></p>
                            <progress className="progress progress-secondary w-full" value="80" max="100"></progress>
                        </div>
                    </div>

                    <div className="card card-border bg-olive-100 w-full">
                        <div className="card-body">
                            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex items-start gap-2">
                                    <span className="mt-0.5 inline-block h-2.5 w-2.5 rounded-full bg-warning"></span>
                                    <div className="min-w-0">
                                        <h2 className="card-title" style={{ fontWeight: "bold", marginBottom: "9px" }}>Tontine famille COULIBALY</h2>
                                        <p className="text-xs leading-5">8 membres . Mensuel . Mise 50 000 F CFA</p>
                                    </div>
                                </div>
                                <div className="text-left sm:text-right">
                                    <span className="text-sm font-bold card-title">400 000 F CFA</span>
                                    <p className="text-[12px]">Prochain versement : 15 Aout 2025</p>
                                </div>
                            </div>
                            <p className="text-left text-sm sm:text-[15px]">Beneficiaire : <span className="font-bold">Ariel COULIBALY </span></p>
                            <progress className="progress progress-warning w-full" value="45" max="100"></progress>
                        </div>
                    </div>
                </div>
            </div>

            {/* activite recente */}
            <div className="mx-2 sm:mx-6">
                <div className="mb-2 ml-0 sm:ml-5">
                    <h2 className="text-left card-title">ACTIVITES RECENTES</h2>
                </div>
                <div className="card card-border bg-olive-100">
                    <div className="card-body divide-y divide-stone-300 p-0">
                        <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: "#F97316" }}>
                                    KA
                                </span>
                                <div>
                                    <p className="font-bold">Kofi Asante</p>
                                    <p className="text-xs text-stone-500">31 Jul 2026</p>
                                </div>
                            </div>
                            <div className="text-left sm:text-right">
                                <p className="font-bold text-emerald-600">+ 25 000 F CFA</p>
                                <p className="text-xs text-stone-500">Cotisation</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: "#3B82F6" }}>
                                    IS
                                </span>
                                <div>
                                    <p className="font-bold">Innocent Soro</p>
                                    <p className="text-xs text-stone-500">30 Jul 2026</p>
                                </div>
                            </div>
                            <div className="text-left sm:text-right">
                                <p className="font-bold text-blue-600">→ 400 000 F CFA</p>
                                <p className="text-xs text-stone-500">Versement</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: "#14B8A6" }}>
                                    AO
                                </span>
                                <div>
                                    <p className="font-bold">Ariel OUATTARA</p>
                                    <p className="text-xs text-stone-500">29 Jul 2026</p>
                                </div>
                            </div>
                            <div className="text-left sm:text-right">
                                <p className="font-bold text-emerald-600">+ 50 000 F CFA</p>
                                <p className="text-xs text-stone-500">Cotisation</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Groupe;
