import { useState } from 'react';
import { router } from '@inertiajs/react';
import AdminLayout from '../../../Components/Admin/Layout';
import StockBadge  from '../../../Components/Admin/StockBadge';

export default function ProductsIndex({ products }) {
    const [search, setSearch] = useState('');

    const filtered = products.data.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    const destroy = (id, name) => {
        if (confirm(`Supprimer "${name}" ?`)) {
            router.delete(`/admin/products/${id}`);
        }
    };

    return (
        <AdminLayout title="Produits">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <input
                    type="search"
                    placeholder="Rechercher un produit…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-72 border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <a href="/admin/products/create" className="btn-primary whitespace-nowrap">
                    + Nouveau produit
                </a>
            </div>

            <div className="bg-white rounded-2xl border border-border overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="px-6 py-16 text-center text-ink-muted text-sm">
                        {search ? `Aucun résultat pour "${search}"` : 'Aucun produit. '}
                        {!search && <a href="/admin/products/create" className="text-brand-500 hover:underline">Créer le premier →</a>}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px]">
                            <thead>
                                <tr className="text-left text-xs text-ink-muted uppercase tracking-wider bg-surface">
                                    <th className="px-6 py-3">Produit</th>
                                    <th className="px-6 py-3">Catégorie</th>
                                    <th className="px-6 py-3">Prix</th>
                                    <th className="px-6 py-3">Badge</th>
                                    <th className="px-6 py-3">Stock</th>
                                    <th className="px-6 py-3">Statut</th>
                                    <th className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filtered.map((p) => (
                                    <tr key={p.id} className="hover:bg-surface/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {p.image ? (
                                                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                                                ) : (
                                                    <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center">
                                                        <svg className="w-5 h-5 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                    </div>
                                                )}
                                                <span className="font-medium text-ink text-sm">{p.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-ink-muted">{p.category}</td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className="font-semibold">{Number(p.price).toFixed(2)} €</span>
                                            {p.original_price && (
                                                <span className="text-ink-muted line-through ml-1 text-xs">{Number(p.original_price).toFixed(2)} €</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {p.badge !== 'none' && (
                                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                                    p.badge === 'new' ? 'bg-brand-100 text-brand-600' : 'bg-red-100 text-red-600'
                                                }`}>
                                                    {p.badge === 'new' ? 'Nouveau' : 'Promo'}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <StockBadge status={p.stock_status} quantity={p.total_stock} />
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                                p.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                                            }`}>
                                                {p.is_active ? 'Actif' : 'Inactif'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <a
                                                    href={`/admin/products/${p.id}/edit`}
                                                    className="text-brand-500 hover:text-brand-600 text-sm font-medium"
                                                >
                                                    Modifier
                                                </a>
                                                <button
                                                    onClick={() => destroy(p.id, p.name)}
                                                    className="text-promo hover:text-promo-dark text-sm font-medium"
                                                >
                                                    Supprimer
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {products.last_page > 1 && (
                <div className="mt-6 flex justify-center gap-2">
                    {products.links.map((link, i) => (
                        <button
                            key={i}
                            onClick={() => link.url && router.get(link.url)}
                            disabled={!link.url}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                link.active
                                    ? 'bg-brand-500 text-white'
                                    : link.url
                                    ? 'bg-white border border-border text-ink hover:bg-surface'
                                    : 'text-ink-muted cursor-not-allowed'
                            }`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
