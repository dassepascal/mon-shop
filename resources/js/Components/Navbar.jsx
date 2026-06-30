import { useState, useEffect, useRef } from 'react';
import { usePage, router } from '@inertiajs/react';

const navLinks = [
    { label: 'Boutique',    href: '#boutique' },
    { label: 'Catégories', href: '#categories' },
    { label: 'Promos',     href: '#promos' },
    { label: 'Nouveautés', href: '#nouveautes' },
];

export default function Navbar() {
    const { cartCount, auth } = usePage().props;
    const user = auth?.user ?? null;
    const [scrolled,    setScrolled]    = useState(false);
    const [menuOpen,    setMenuOpen]    = useState(false);
    const [searchOpen,  setSearchOpen]  = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const accountRef = useRef(null);

    const logout = () => router.post('/logout');

    useEffect(() => {
        const handler = (e) => {
            if (accountRef.current && !accountRef.current.contains(e.target)) {
                setAccountOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <a href="/" className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-black text-sm">M</span>
                        </div>
                        <span className="font-black text-xl text-ink tracking-tight">
                            Mon<span className="text-brand-500">Shop</span>
                        </span>
                    </a>

                    {/* Nav desktop */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium text-ink-muted hover:text-brand-500 transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Actions desktop */}
                    <div className="hidden md:flex items-center gap-4">
                        {/* Recherche */}
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="p-2 text-ink-muted hover:text-brand-500 transition-colors"
                            aria-label="Rechercher"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                            </svg>
                        </button>

                        {/* Favoris */}
                        <button className="p-2 text-ink-muted hover:text-brand-500 transition-colors" aria-label="Favoris">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>

                        {/* Connexion / Compte */}
                        {user ? (
                            <div className="relative" ref={accountRef}>
                                <button
                                    onClick={() => setAccountOpen(!accountOpen)}
                                    className="p-2 text-ink-muted hover:text-brand-500 transition-colors"
                                    aria-label="Mon compte"
                                    title={user.name}
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M5.121 17.804A8.966 8.966 0 0112 15c2.21 0 4.235.8 5.879 2.121M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </button>
                                {accountOpen && (
                                    <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl border border-border shadow-lg py-1 z-50">
                                        <p className="px-4 py-2 text-xs text-ink-muted font-medium truncate border-b border-border mb-1">
                                            {user.name}
                                        </p>
                                        {user.is_admin && (
                                            <a href="/admin" className="block px-4 py-2 text-sm text-ink hover:text-brand-500 hover:bg-gray-50">
                                                Administration
                                            </a>
                                        )}
                                        <button
                                            onClick={logout}
                                            className="w-full text-left px-4 py-2 text-sm text-ink hover:text-red-500 hover:bg-gray-50"
                                        >
                                            Se déconnecter
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <a
                                href="/login"
                                className="p-2 text-ink-muted hover:text-brand-500 transition-colors"
                                aria-label="Se connecter"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h7a2 2 0 012 2v1" />
                                </svg>
                            </a>
                        )}

                        {/* Panier */}
                        <a href="/cart" className="relative p-2 text-ink-muted hover:text-brand-500 transition-colors" aria-label="Panier">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-promo text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </a>
                    </div>

                    {/* Bouton mobile */}
                    <button
                        className="md:hidden p-2 text-ink"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Menu"
                    >
                        {menuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Barre de recherche */}
                {searchOpen && (
                    <div className="pb-4 hidden md:block">
                        <input
                            type="search"
                            placeholder="Rechercher un produit…"
                            autoFocus
                            className="w-full border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                    </div>
                )}
            </div>

            {/* Menu mobile */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-border px-4 pb-4">
                    <div className="flex flex-col gap-1 pt-3">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="py-2 text-sm font-medium text-ink-muted hover:text-brand-500"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="flex items-center gap-6 pt-3 border-t border-border mt-2">
                            <button className="text-ink-muted text-sm">Rechercher</button>
                            <button className="text-ink-muted text-sm">Favoris</button>
                            <a href="/cart" className="text-ink-muted text-sm flex items-center gap-1">
                                Panier {cartCount > 0 && <span className="bg-promo text-white text-xs px-1.5 py-0.5 rounded-full">{cartCount}</span>}
                            </a>
                            {user ? (
                                <button onClick={logout} className="text-ink-muted text-sm hover:text-red-500">
                                    {user.name} · Déconnexion
                                </button>
                            ) : (
                                <a href="/login" className="text-ink-muted text-sm">Connexion</a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
