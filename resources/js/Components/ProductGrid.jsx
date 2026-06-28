import ProductCard from './ProductCard';

export default function ProductGrid({ id, title, products, bg = 'bg-white' }) {
    return (
        <section id={id} className={`py-20 ${bg}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="section-title">{title}</h2>
                    </div>
                    <a href="#" className="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1">
                        Voir tout
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
