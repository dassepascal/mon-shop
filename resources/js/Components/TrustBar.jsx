const signals = [
    {
        icon: '🚚',
        title: 'Livraison gratuite',
        sub: 'Dès 50 € d\'achat',
    },
    {
        icon: '🔄',
        title: 'Retour 30 jours',
        sub: 'Satisfait ou remboursé',
    },
    {
        icon: '🔒',
        title: 'Paiement sécurisé',
        sub: 'CB, PayPal, Apple Pay',
    },
    {
        icon: '⭐',
        title: '4.8 / 5 étoiles',
        sub: 'Plus de 12 000 avis',
    },
];

export default function TrustBar() {
    return (
        <section className="bg-ink py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {signals.map((s) => (
                        <div key={s.title} className="flex items-center gap-3">
                            <span className="text-2xl flex-shrink-0">{s.icon}</span>
                            <div>
                                <div className="text-white font-semibold text-sm">{s.title}</div>
                                <div className="text-white/60 text-xs mt-0.5">{s.sub}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
