import { useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/register');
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
                    <h1 className="text-xl font-black text-ink mb-1">Créer un compte</h1>
                    <p className="text-sm text-ink-muted mb-6">
                        Déjà inscrit ?{' '}
                        <a href="/login" className="text-brand-500 hover:underline font-medium">
                            Se connecter
                        </a>
                    </p>

                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-ink mb-1">
                                Nom complet
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                autoComplete="name"
                                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                placeholder="Jean Dupont"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                            )}
                        </div>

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
                                autoComplete="new-password"
                                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                placeholder="8 caractères minimum"
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-ink mb-1">
                                Confirmer le mot de passe
                            </label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                autoComplete="new-password"
                                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold rounded-xl transition-colors"
                        >
                            {processing ? 'Création…' : 'Créer mon compte'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
