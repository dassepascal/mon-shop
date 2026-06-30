import { router, usePage } from '@inertiajs/react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

export default function Cart({ items, total }) {
    const { flash } = usePage().props;

    const remove = (id) => {
        router.delete(`/cart/remove/${id}`, { preserveScroll: true });
    };

    const setQuantity = (id, quantity) => {
        if (quantity < 1) return;
        router.patch(`/cart/update/${id}`, { quantity }, { preserveScroll: true });
    };

    const checkout = () => {
        router.post('/checkout');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-3xl mx-auto w-full px-4 pt-24 pb-16">
                <h1 className="text-2xl font-black text-ink mb-8">Mon panier</h1>

                {flash?.error && (
                    <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                        {flash.error}
                    </div>
                )}

                {items.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-ink-muted text-lg mb-6">Votre panier est vide.</p>
                        <a href="/" className="btn-primary inline-block px-6 py-3 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-600 transition-colors">
                            Continuer mes achats
                        </a>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl border border-border p-4 flex items-center gap-4">
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-ink truncate">{item.name}</p>
                                    <p className="text-sm text-ink-muted mt-0.5">
                                        {Number(item.price).toFixed(2)} € l'unité
                                    </p>
                                </div>

                                {/* Sélecteur de quantité */}
                                <div className="flex items-center border border-border rounded-lg">
                                    <button
                                        onClick={() => setQuantity(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                        className="w-8 h-8 flex items-center justify-center text-ink-muted hover:text-brand-500 disabled:opacity-30 disabled:cursor-not-allowed"
                                        aria-label="Diminuer"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                        </svg>
                                    </button>
                                    <span className="w-8 text-center text-sm font-semibold text-ink">{item.quantity}</span>
                                    <button
                                        onClick={() => setQuantity(item.id, item.quantity + 1)}
                                        disabled={item.quantity >= 99}
                                        className="w-8 h-8 flex items-center justify-center text-ink-muted hover:text-brand-500 disabled:opacity-30 disabled:cursor-not-allowed"
                                        aria-label="Augmenter"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                        </svg>
                                    </button>
                                </div>

                                <p className="font-bold text-ink whitespace-nowrap w-20 text-right">
                                    {(item.price * item.quantity).toFixed(2)} €
                                </p>
                                <button
                                    onClick={() => remove(item.id)}
                                    className="p-2 text-ink-muted hover:text-red-500 transition-colors"
                                    aria-label="Supprimer"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        ))}

                        <div className="bg-white rounded-xl border border-border p-4 flex items-center justify-between mt-6">
                            <span className="text-lg font-semibold text-ink">Total</span>
                            <span className="text-2xl font-black text-brand-500">{Number(total).toFixed(2)} €</span>
                        </div>

                        <button
                            onClick={checkout}
                            className="w-full mt-4 py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-colors text-lg"
                        >
                            Payer avec Stripe
                        </button>

                        <a href="/" className="block text-center text-sm text-ink-muted hover:text-brand-500 mt-3 transition-colors">
                            ← Continuer mes achats
                        </a>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
