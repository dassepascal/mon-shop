import { useState } from 'react';

const reviews = [
    {
        name: 'Marie L.',
        location: 'Paris',
        rating: 5,
        text: 'Livraison ultra-rapide, emballage soigné et produits exactement conformes aux photos. Je recommande sans hésiter !',
        product: 'Robe d\'été florale',
        avatar: 'ML',
        color: 'from-pink-400 to-purple-400',
    },
    {
        name: 'Thomas B.',
        location: 'Lyon',
        rating: 5,
        text: 'Qualité top pour le prix. Le jean slim est parfait, coupe impeccable. Client fidèle depuis 2 ans.',
        product: 'Jean slim stretch',
        avatar: 'TB',
        color: 'from-blue-400 to-indigo-400',
    },
    {
        name: 'Sophie M.',
        location: 'Bordeaux',
        rating: 4,
        text: 'Service client réactif et retour facilité. J\'avais pris la mauvaise taille, échange en 48h chrono.',
        product: 'Sneakers urbaines',
        avatar: 'SM',
        color: 'from-green-400 to-teal-400',
    },
];

function Stars({ n }) {
    return (
        <div className="flex gap-1">
            {[1,2,3,4,5].map((i) => (
                <svg key={i} className={`w-4 h-4 ${i <= n ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function Testimonials() {
    const [active, setActive] = useState(0);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="section-title">Ce que disent nos clients</h2>
                    <p className="section-subtitle">Plus de 12 000 avis vérifiés — note moyenne 4.8/5</p>
                </div>

                {/* Desktop */}
                <div className="hidden md:grid grid-cols-3 gap-8">
                    {reviews.map((r) => (
                        <div key={r.name} className="bg-surface rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow">
                            <Stars n={r.rating} />
                            <p className="mt-4 text-ink leading-relaxed">"{r.text}"</p>
                            <p className="mt-3 text-xs text-ink-muted italic">À propos de : {r.product}</p>
                            <div className="mt-6 flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center text-white text-xs font-bold`}>
                                    {r.avatar}
                                </div>
                                <div>
                                    <div className="font-semibold text-sm text-ink">{r.name}</div>
                                    <div className="text-xs text-ink-muted">{r.location}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile carousel */}
                <div className="md:hidden">
                    <div className="bg-surface rounded-2xl border border-border p-8">
                        <Stars n={reviews[active].rating} />
                        <p className="mt-4 text-ink leading-relaxed">"{reviews[active].text}"</p>
                        <p className="mt-3 text-xs text-ink-muted italic">À propos de : {reviews[active].product}</p>
                        <div className="mt-6 flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${reviews[active].color} flex items-center justify-center text-white text-xs font-bold`}>
                                {reviews[active].avatar}
                            </div>
                            <div>
                                <div className="font-semibold text-sm text-ink">{reviews[active].name}</div>
                                <div className="text-xs text-ink-muted">{reviews[active].location}</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-2 mt-4">
                        {reviews.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                className={`w-2.5 h-2.5 rounded-full transition-colors ${i === active ? 'bg-brand-500' : 'bg-border'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
