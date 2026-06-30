import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Components/Admin/Layout';
import StockBadge  from '../../../Components/Admin/StockBadge';

function StockRow({ stock, productId }) {
    const [editing, setEditing] = useState(false);
    const { data, setData, put, processing } = useForm({
        quantity:        stock.quantity,
        alert_threshold: stock.alert_threshold,
    });

    const save = () => {
        put(`/admin/stock/${stock.id}`, {
            onSuccess: () => setEditing(false),
        });
    };

    return (
        <tr className="hover:bg-surface/50 transition-colors">
            <td className="px-4 py-3 text-sm text-ink-muted">
                {[stock.size, stock.color].filter(Boolean).join(' / ') || 'Unique'}
            </td>
            <td className="px-4 py-3">
                {editing ? (
                    <input
                        type="number"
                        min="0"
                        value={data.quantity}
                        onChange={(e) => setData('quantity', parseInt(e.target.value) || 0)}
                        className="w-20 border border-border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                ) : (
                    <span className="text-sm font-semibold text-ink">{stock.quantity}</span>
                )}
            </td>
            <td className="px-4 py-3">
                {editing ? (
                    <input
                        type="number"
                        min="0"
                        value={data.alert_threshold}
                        onChange={(e) => setData('alert_threshold', parseInt(e.target.value) || 0)}
                        className="w-20 border border-border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                ) : (
                    <span className="text-sm text-ink-muted">{stock.alert_threshold}</span>
                )}
            </td>
            <td className="px-4 py-3">
                <StockBadge status={stock.status} />
            </td>
            <td className="px-4 py-3">
                {editing ? (
                    <div className="flex items-center gap-2">
                        <button
                            onClick={save}
                            disabled={processing}
                            className="text-xs font-semibold text-brand-500 hover:text-brand-600 disabled:opacity-60"
                        >
                            {processing ? 'Sauvegarde…' : 'Sauver'}
                        </button>
                        <button
                            onClick={() => setEditing(false)}
                            className="text-xs text-ink-muted hover:text-ink"
                        >
                            Annuler
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => setEditing(true)}
                        className="text-xs font-semibold text-brand-500 hover:text-brand-600"
                    >
                        Modifier
                    </button>
                )}
            </td>
        </tr>
    );
}

export default function StockIndex({ products, alertCount, outOfStock }) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const filtered = products.filter((p) => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'all' || p.stock_status === filter;
        return matchSearch && matchFilter;
    });

    return (
        <AdminLayout title="Gestion des stocks">
            {/* Alertes */}
            {(alertCount > 0 || outOfStock > 0) && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                    {alertCount > 0 && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-3 flex items-center gap-3">
                            <svg className="w-5 h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            <div>
                                <div className="text-sm font-bold text-yellow-800">{alertCount} alerte{alertCount > 1 ? 's' : ''}</div>
                                <div className="text-xs text-yellow-600">Quantité ≤ seuil</div>
                            </div>
                        </div>
                    )}
                    {outOfStock > 0 && (
                        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
                            <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                            </svg>
                            <div>
                                <div className="text-sm font-bold text-red-800">{outOfStock} rupture{outOfStock > 1 ? 's' : ''}</div>
                                <div className="text-xs text-red-600">Stock à zéro</div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Filtres */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <input
                    type="search"
                    placeholder="Rechercher un produit…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-72 border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <div className="flex gap-2">
                    {[
                        { value: 'all',     label: 'Tous' },
                        { value: 'alerte',  label: '⚠️ Alertes' },
                        { value: 'rupture', label: '❌ Ruptures' },
                    ].map((f) => (
                        <button
                            key={f.value}
                            onClick={() => setFilter(f.value)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                filter === f.value
                                    ? 'bg-brand-500 text-white'
                                    : 'bg-white border border-border text-ink-muted hover:text-ink'
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tableau */}
            <div className="space-y-4">
                {filtered.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-border px-6 py-16 text-center text-ink-muted text-sm">
                        Aucun produit trouvé.
                    </div>
                ) : (
                    filtered.map((product) => (
                        <div key={product.id} className="bg-white rounded-2xl border border-border overflow-hidden">
                            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                                <div>
                                    <span className="font-semibold text-ink">{product.name}</span>
                                    <span className="text-xs text-ink-muted ml-2">{product.category}</span>
                                </div>
                                <StockBadge status={product.stock_status} quantity={product.total_stock} />
                            </div>

                            {product.stocks.length === 0 ? (
                                <div className="px-6 py-4 text-sm text-ink-muted">
                                    Aucune déclinaison.{' '}
                                    <a href={`/admin/products/${product.id}/edit`} className="text-brand-500 hover:underline">
                                        Ajouter un stock →
                                    </a>
                                </div>
                            ) : (
                                <table className="w-full">
                                    <thead>
                                        <tr className="text-left text-xs text-ink-muted uppercase tracking-wider bg-surface">
                                            <th className="px-4 py-2">Déclinaison</th>
                                            <th className="px-4 py-2">Quantité</th>
                                            <th className="px-4 py-2">Seuil alerte</th>
                                            <th className="px-4 py-2">Statut</th>
                                            <th className="px-4 py-2">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {product.stocks.map((stock) => (
                                            <StockRow key={stock.id} stock={stock} productId={product.id} />
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    ))
                )}
            </div>
        </AdminLayout>
    );
}
