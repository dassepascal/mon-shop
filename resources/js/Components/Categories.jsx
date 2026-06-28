const icons = {
    'Femme':  '👗',
    'Homme':  '👕',
    'Enfant': '🧸',
    'Maison': '🏠',
};

export default function Categories({ categories }) {
    return (
        <section id="categories" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="section-title">Nos catégories</h2>
                    <p className="section-subtitle">Trouvez exactement ce qu'il vous faut</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <a
                            key={cat.id}
                            href={`#cat-${cat.id}`}
                            className={`group relative bg-gradient-to-br ${cat.color} rounded-3xl p-8 text-center hover:scale-105 transition-transform duration-300 cursor-pointer border border-border/50`}
                        >
                            <div className="text-5xl mb-4">{icons[cat.name] ?? '🛍️'}</div>
                            <div className="font-bold text-lg text-ink">{cat.name}</div>
                            <div className="text-sm text-ink-muted mt-1">{cat.count} articles</div>
                            <div className="mt-4 text-xs font-semibold text-brand-500 group-hover:underline">
                                Voir la sélection →
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
