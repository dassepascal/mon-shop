export default function Brands({ brands }) {
    return (
        <section className="py-16 bg-surface border-y border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-sm font-semibold text-ink-muted uppercase tracking-widest mb-10">
                    Nos marques partenaires
                </p>
                <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
                    {brands.map((brand) => (
                        <span
                            key={brand}
                            className="text-xl font-black text-ink/30 hover:text-brand-500 transition-colors cursor-pointer tracking-tight"
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
