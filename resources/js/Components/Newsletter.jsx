import { useForm, usePage } from '@inertiajs/react';

export default function Newsletter() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({ email: '' });

    const submit = (e) => {
        e.preventDefault();
        post('/newsletter', { onSuccess: () => reset() });
    };

    return (
        <section className="py-20 bg-gradient-to-br from-brand-600 to-purple-600">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="text-4xl">📬</span>
                <h2 className="mt-4 text-3xl md:text-4xl font-black text-white">
                    −10 % sur votre première commande
                </h2>
                <p className="mt-4 text-white/80 text-lg">
                    Inscrivez-vous à notre newsletter et recevez votre code de réduction immédiatement.
                </p>

                {flash?.newsletter_success ? (
                    <div className="mt-8 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-8 py-6">
                        <span className="text-2xl">🎉</span>
                        <p className="mt-2 text-white font-semibold">{flash.newsletter_success}</p>
                    </div>
                ) : (
                    <form onSubmit={submit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                        <div className="flex-1">
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="votre@email.com"
                                className="w-full px-5 py-4 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-white/50 border-0"
                            />
                            {errors.email && (
                                <p className="text-yellow-300 text-sm mt-1 text-left">{errors.email}</p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-white text-brand-600 font-bold px-8 py-4 rounded-xl hover:bg-brand-50 transition-colors whitespace-nowrap disabled:opacity-60"
                        >
                            {processing ? 'Envoi…' : "M'inscrire"}
                        </button>
                    </form>
                )}

                <p className="mt-4 text-white/50 text-xs">
                    Pas de spam. Désinscription en un clic.
                </p>
            </div>
        </section>
    );
}
