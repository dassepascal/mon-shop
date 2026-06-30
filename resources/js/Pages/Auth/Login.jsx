import { useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <a href="/" className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-black text-base">M</span>
                    </div>
                    <span className="font-black text-2xl text-ink tracking-tight">
                        Mon<span className="text-brand-500">Shop</span>
                    </span>
                </a>

                <div className="bg-white rounded-2xl border border-border shadow-sm p-8">
                    <h1 className="text-xl font-black text-ink mb-1">Connexion</h1>
                    <p className="text-sm text-ink-muted mb-6">
                        Pas encore de compte ?{' '}
                        <a href="/register" className="text-brand-500 hover:underline font-medium">
                            S'inscrire
                        </a>
                    </p>

                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-ink mb-1">
                                Adresse e-mail
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                autoComplete="email"
                                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                placeholder="vous@exemple.com"
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-ink mb-1">
                                Mot de passe
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                autoComplete="current-password"
                                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                placeholder="••••••••"
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                id="remember"
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="rounded border-border text-brand-500 focus:ring-brand-500"
                            />
                            <label htmlFor="remember" className="text-sm text-ink-muted">
                                Se souvenir de moi
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold rounded-xl transition-colors"
                        >
                            {processing ? 'Connexion…' : 'Se connecter'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
