import { router } from '@inertiajs/react';
import { useState } from 'react';

function Stars({ rating }) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className={`w-3.5 h-3.5 ${i <= rating ? 'text-yellow-400' : 'text-gray-200'}`}
                    fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function ProductCard({ product }) {
    const [processing, setProcessing] = useState(false);

    const addToCart = () => {
        setProcessing(true);
        router.post('/cart/add', {
            product_id:   product.id,
            product_name: product.name,
            price:        product.price,
        }, {
            preserveScroll: true,
            onFinish: () => setProcessing(false),
        });
    };

    const discount = product.originalPrice
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : null;

    return (
        <div className="product-card group">
            {/* Image */}
            <div className="relative bg-gradient-to-br from-brand-50 to-purple-50 aspect-square overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-brand-200">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>

                {/* Badge */}
                {product.badge === 'new'   && <span className="badge-new">Nouveau</span>}
                {product.badge === 'promo' && <span className="badge-promo">−{discount}%</span>}

                {/* Favori */}
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity hover:text-promo">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Catégorie */}
                <span className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm text-xs font-medium text-ink-muted px-2 py-1 rounded-full">
                    {product.category}
                </span>
            </div>

            {/* Infos */}
            <div className="p-4">
                <h3 className="font-semibold text-ink text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
                    {product.name}
                </h3>

                <div className="flex items-center gap-2 mt-2">
                    <Stars rating={product.rating} />
                    <span className="text-xs text-ink-muted">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between mt-3">
                    <div>
                        <span className="text-lg font-black text-ink">
                            {product.price.toFixed(2)} €
                        </span>
                        {product.originalPrice && (
                            <span className="text-sm text-ink-muted line-through ml-2">
                                {product.originalPrice.toFixed(2)} €
                            </span>
                        )}
                    </div>
                </div>

                <button
                    onClick={addToCart}
                    disabled={processing}
                    className="mt-3 w-full py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-lg hover:bg-brand-600 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {processing ? 'Ajout…' : 'Ajouter au panier'}
                </button>
            </div>
        </div>
    );
}
