import AdminLayout from '../../Components/Admin/Layout';
import StatsCard   from '../../Components/Admin/StatsCard';
import StockBadge  from '../../Components/Admin/StockBadge';

export default function Dashboard({ stats, recentProducts }) {
    return (
        <AdminLayout title="Dashboard">
            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <StatsCard
                    label="Produits actifs"
                    value={stats.active_products}
                    sub={`${stats.total_products} au total`}
                    color="brand"
                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>}
                />
                <StatsCard
                    label="Catégories"
                    value={stats.total_categories}
                    color="ink"
                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>}
                />
                <StatsCard
                    label="Alertes stock"
                    value={stats.stock_alerts}
                    sub="Quantité ≤ seuil"
                    color="warning"
                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
                />
                <StatsCard
                    label="En rupture"
                    value={stats.out_of_stock}
                    sub="Déclinaisons à 0"
                    color="danger"
                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>}
                />
            </div>

            {/* Derniers produits */}
            <div className="bg-white rounded-2xl border border-border">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <h2 className="font-bold text-ink">Derniers produits ajoutés</h2>
                    <a href="/admin/products" className="text-sm text-brand-500 hover:text-brand-600 font-medium">
                        Voir tout →
                    </a>
                </div>

                {recentProducts.length === 0 ? (
                    <div className="px-6 py-12 text-center text-ink-muted text-sm">
                        Aucun produit pour l'instant.{' '}
                        <a href="/admin/products/create" className="text-brand-500 hover:underline">Créer le premier</a>
                    </div>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs text-ink-muted uppercase tracking-wider">
                                <th className="px-6 py-3">Produit</th>
                                <th className="px-6 py-3 hidden md:table-cell">Catégorie</th>
                                <th className="px-6 py-3">Prix</th>
                                <th className="px-6 py-3">Stock</th>
                                <th className="px-6 py-3 hidden sm:table-cell">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {recentProducts.map((p) => (
                                <tr key={p.id} className="hover:bg-surface transition-colors">
                                    <td className="px-6 py-4">
                                        <a href={`/admin/products/${p.id}/edit`} className="font-medium text-ink hover:text-brand-500 text-sm">
                                            {p.name}
                                        </a>
                                    </td>
                                    <td className="px-6 py-4 hidden md:table-cell text-sm text-ink-muted">{p.category}</td>
                                    <td className="px-6 py-4 text-sm font-semibold">{Number(p.price).toFixed(2)} €</td>
                                    <td className="px-6 py-4">
                                        <StockBadge status={p.stock_status} quantity={p.total_stock} />
                                    </td>
                                    <td className="px-6 py-4 hidden sm:table-cell">
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                            p.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                                        }`}>
                                            {p.is_active ? 'Actif' : 'Inactif'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </AdminLayout>
    );
}
