export default function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-brand-50 via-white to-purple-50 pt-24 pb-16 overflow-hidden">

            {/* Cercles décoratifs */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-brand-100 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-30" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Texte */}
                    <div>
                        <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-600 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                            <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
                            Soldes d'été — Jusqu'à −50 %
                        </span>

                        <h1 className="text-5xl md:text-6xl font-black text-ink leading-tight">
                            La mode qui
                            <span className="text-brand-500"> vous ressemble</span>
                        </h1>

                        <p className="mt-6 text-xl text-ink-muted leading-relaxed max-w-lg">
                            Des milliers d'articles tendance livrés chez vous en 24h.
                            Qualité premium, prix accessibles, retours gratuits.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a href="#boutique" className="btn-primary text-base px-8 py-4">
                                Découvrir la boutique
                            </a>
                            <a href="#promos" className="btn-promo text-base px-8 py-4">
                                Voir les promos
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="mt-12 grid grid-cols-3 gap-6">
                            {[
                                { value: '50k+', label: 'Clients satisfaits' },
                                { value: '10k+', label: 'Références disponibles' },
                                { value: '4.8★', label: 'Note moyenne' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="text-2xl font-black text-brand-500">{stat.value}</div>
                                    <div className="text-sm text-ink-muted mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image placeholder */}
                    <div className="relative">
                        <div className="relative bg-gradient-to-br from-brand-100 to-purple-100 rounded-3xl aspect-[4/5] flex items-center justify-center overflow-hidden shadow-2xl">
                            <div className="text-center text-brand-400">
                                <svg className="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p className="text-sm font-medium opacity-60">Image hero principale</p>
                                <p className="text-xs opacity-40 mt-1">Recommandé : 800×1000px</p>
                            </div>
                        </div>

                        {/* Badge flottant */}
                        <div className="absolute -top-4 -right-4 bg-promo text-white rounded-2xl px-4 py-3 shadow-lg">
                            <div className="text-xs font-medium">SOLDES</div>
                            <div className="text-2xl font-black">−50%</div>
                        </div>

                        {/* Badge livraison */}
                        <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-lg border border-border">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">🚚</span>
                                <div>
                                    <div className="text-xs text-ink-muted">Livraison</div>
                                    <div className="text-sm font-bold text-ink">Gratuite dès 50 €</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
