export default function PromoBanner() {
    return (
        <section id="promos" className="py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="relative bg-gradient-to-r from-brand-600 via-brand-500 to-purple-500 rounded-3xl overflow-hidden">

                    {/* Cercles décoratifs */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
                    <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-white/5 rounded-full translate-y-1/2" />

                    <div className="relative grid md:grid-cols-2 gap-8 items-center px-8 md:px-16 py-12">
                        {/* Texte */}
                        <div>
                            <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
                                Offre limitée
                            </span>
                            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                                Soldes d'été
                                <br />
                                <span className="text-yellow-300">jusqu'à −50%</span>
                            </h2>
                            <p className="mt-4 text-white/80 text-lg">
                                Sur des milliers d'articles sélectionnés.
                                <br />
                                Offre valable jusqu'au <strong className="text-white">31 juillet 2026</strong>.
                            </p>
                            <a
                                href="#boutique"
                                className="mt-8 inline-flex items-center gap-2 bg-white text-brand-600 font-bold px-8 py-4 rounded-xl hover:bg-brand-50 transition-colors"
                            >
                                J'en profite maintenant
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </a>
                        </div>

                        {/* Compteur visuel */}
                        <div className="flex justify-center md:justify-end">
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { value: '03', label: 'Jours' },
                                    { value: '18', label: 'Heures' },
                                    { value: '42', label: 'Minutes' },
                                    { value: '17', label: 'Secondes' },
                                ].map((t) => (
                                    <div key={t.label} className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                                        <div className="text-3xl font-black text-white">{t.value}</div>
                                        <div className="text-xs text-white/70 mt-1 uppercase tracking-wide">{t.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
