import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

export default function CheckoutSuccess({ order }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-2xl mx-auto w-full px-4 pt-24 pb-16 text-center">
                <div className="bg-white rounded-2xl border border-border p-10 shadow-sm">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <h1 className="text-2xl font-black text-ink mb-2">Paiement confirmé !</h1>
                    <p className="text-ink-muted mb-8">
                        Merci pour votre commande{order?.customer_name ? `, ${order.customer_name}` : ''}.
                        Un email de confirmation vous sera envoyé.
                    </p>

                    {order && (
                        <div className="text-left border border-border rounded-xl overflow-hidden mb-8">
                            <div className="bg-gray-50 px-4 py-3 border-b border-border">
                                <p className="text-sm font-semibold text-ink">Commande #{order.id}</p>
                            </div>
                            <div className="divide-y divide-border">
                                {order.items?.map((item) => (
                                    <div key={item.id} className="px-4 py-3 flex justify-between text-sm">
                                        <span className="text-ink">{item.name} × {item.quantity}</span>
                                        <span className="font-medium text-ink">{(item.price * item.quantity).toFixed(2)} €</span>
                                    </div>
                                ))}
                                <div className="px-4 py-3 flex justify-between font-bold">
                                    <span>Total</span>
                                    <span className="text-brand-500">{Number(order.total).toFixed(2)} €</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <a
                        href="/"
                        className="inline-block px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-colors"
                    >
                        Retour à la boutique
                    </a>
                </div>
            </main>

            <Footer />
        </div>
    );
}
