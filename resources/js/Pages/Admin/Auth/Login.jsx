import { useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <div className="min-h-screen bg-ink flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-500 rounded-2xl mb-4">
                        <span className="text-white font-black text-xl">M</span>
                    </div>
                    <h1 className="text-2xl font-black text-white">Administration</h1>
                    <p className="text-white/50 text-sm mt-1">MonShop — espace réservé</p>
                </div>

                <form
                    onSubmit={submit}
                    className="bg-white rounded-2xl p-8 space-y-5 shadow-2xl"
                >
                    <div>
                        <label className="block text-sm font-medium text-ink mb-1.5">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            autoFocus
                            className="w-full border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                            placeholder="admin@exemple.com"
                        />
                        {errors.email && (
                            <p className="text-promo text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-ink mb-1.5">Mot de passe</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                            placeholder="••••••••"
                        />
                        {errors.password && (
                            <p className="text-promo text-xs mt-1">{errors.password}</p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="w-4 h-4 text-brand-500 rounded"
                        />
                        <span className="text-sm text-ink-muted">Se souvenir de moi</span>
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full btn-primary py-3 disabled:opacity-60"
                    >
                        {processing ? 'Connexion…' : 'Se connecter'}
                    </button>
                </form>

                <p className="text-center text-white/30 text-xs mt-6">
                    <a href="/" className="hover:text-white/60 transition-colors">← Retour à la boutique</a>
                </p>
            </div>
        </div>
    );
}
